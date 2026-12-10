#!/usr/bin/env python3
"""
KLIO Publishing Queue Auto-Publisher

Reads due items (date <= today in Asia/Taipei) from `<source-dir>/queue/ebook-entries.json`,
copies required assets (and upgraded index.html if needed) into `<target-dir>` (main branch),
inserts the JSON entries into `<target-dir>/assets/js/klio-reports-data.js`,
updates cache-busting `?v=` in `<target-dir>/index.html`,
and archives published entries in `<source-dir>/queue/`.

Usage:
  python queue/publish-due.py --source-dir . --target-dir ../main-wt --dry-run --today 2026-12-12
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import shutil
import sys
from pathlib import Path

TAIPEI_TZ = dt.timezone(dt.timedelta(hours=8))
REPORTS_ANCHOR = "window.KLIO_REPORTS = [\n"
QUEUE_ENTRIES_REL = Path("queue/ebook-entries.json")
QUEUE_MD_REL = Path("queue/QUEUE.md")
REPORTS_DATA_REL = Path("assets/js/klio-reports-data.js")
INDEX_REL = Path("index.html")


def get_today_taipei(override: str | None) -> str:
    if override:
        dt.date.fromisoformat(override)  # validate YYYY-MM-DD
        return override
    return dt.datetime.now(TAIPEI_TZ).date().isoformat()


def normalize_rel_asset(path_str: str) -> Path | None:
    if not path_str or path_str.startswith(("http://", "https://", "//")):
        return None
    cleaned = path_str.lstrip("./").lstrip("/")
    return Path(cleaned)


def format_entry_js(entry: dict) -> str:
    raw = json.dumps(entry, ensure_ascii=False, indent=2)
    return "\n".join("  " + line for line in raw.splitlines())


def update_reports_data(data_path: Path, due_entries: list[dict], dry_run: bool) -> list[dict]:
    content = data_path.read_text(encoding="utf-8")
    if REPORTS_ANCHOR not in content:
        raise RuntimeError(f"找不到 {REPORTS_ANCHOR.strip()} 錨點：{data_path}")

    # Only insert entries whose `file` key is not already present in main
    to_insert = []
    for entry in due_entries:
        file_key = entry.get("file", "")
        if file_key and f'"file": "{file_key}"' in content:
            print(f"[skip] 已存在於 klio-reports-data.js：{file_key}")
            continue
        to_insert.append(entry)

    if not to_insert:
        return []

    # Sort newest first so multiple due items preserve newest-on-top order
    ordered = sorted(to_insert, key=lambda e: e.get("date", ""), reverse=True)
    blocks = ",\n".join(format_entry_js(e) for e in ordered) + ",\n"
    updated = content.replace(REPORTS_ANCHOR, REPORTS_ANCHOR + blocks, 1)

    if not dry_run:
        data_path.write_text(updated, encoding="utf-8", newline="\n")
    return ordered


def sync_index_html(source_dir: Path, target_dir: Path, today: str, dry_run: bool) -> bool:
    src_index = source_dir / INDEX_REL
    dst_index = target_dir / INDEX_REL
    dst_text = dst_index.read_text(encoding="utf-8")
    needs_upgrade = "renderEbookSpotlightDeck" not in dst_text

    base_text = src_index.read_text(encoding="utf-8") if needs_upgrade else dst_text
    version_tag = today.replace("-", "") + "a"
    updated_text, count = re.subn(
        r"(klio-reports-data\.js\?v=)[0-9a-zA-Z_-]+",
        rf"\g<1>{version_tag}",
        base_text,
        count=1,
    )
    if count == 0:
        updated_text = base_text.replace(
            "klio-reports-data.js",
            f"klio-reports-data.js?v={version_tag}",
            1,
        )

    if needs_upgrade:
        print("[sync] 首次發布電子書入口：將同步升級版 index.html 至 main")
    print(f"[bump] 更新 index.html 資料版本號為 ?v={version_tag}")

    if not dry_run:
        dst_index.write_text(updated_text, encoding="utf-8", newline="\n")
    return needs_upgrade


def copy_assets(source_dir: Path, target_dir: Path, entries: list[dict], dry_run: bool) -> list[str]:
    copied = []
    for entry in entries:
        cover_rel = normalize_rel_asset(entry.get("cover", ""))
        if not cover_rel:
            continue
        src = source_dir / cover_rel
        dst = target_dir / cover_rel
        if not src.exists():
            raise FileNotFoundError(f"找不到封面圖：{src}")
        copied.append(cover_rel.as_posix())
        print(f"[copy] {cover_rel.as_posix()}")
        if not dry_run:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)
    return copied


def archive_queue_files(source_dir: Path, remaining: list[dict], published: list[dict], dry_run: bool) -> None:
    entries_path = source_dir / QUEUE_ENTRIES_REL
    if not dry_run:
        entries_path.write_text(
            json.dumps(remaining, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
            newline="\n",
        )

    queue_md_path = source_dir / QUEUE_MD_REL
    if not queue_md_path.exists():
        return

    md = queue_md_path.read_text(encoding="utf-8")
    published_hrefs = {e.get("href", "").lstrip("./") for e in published}

    # Remove published rows from 待發布清單
    new_lines = []
    for line in md.splitlines():
        if line.startswith("|") and any(h and h in line for h in published_hrefs):
            continue
        new_lines.append(line)
    md = "\n".join(new_lines) + "\n"

    # Insert archived rows right below the 已發布歸檔紀錄 table separator
    archive_header = "| :---: | :--- | :--- | :--- | :--- |"
    if archive_header in md:
        rows = []
        for e in published:
            href_clean = e.get("href", "").lstrip("./")
            rows.append(
                f"| {e.get('date', '')} | `{href_clean}` | `{e.get('series', 'ai-dev')}` | {e.get('title', '')} | — |"
            )
        md = md.replace(archive_header + "\n", archive_header + "\n" + "\n".join(rows) + "\n", 1)

    if not dry_run:
        queue_md_path.write_text(md, encoding="utf-8", newline="\n")


def main() -> int:
    parser = argparse.ArgumentParser(description="Auto-publish due KLIO queue entries to main.")
    parser.add_argument("--source-dir", required=True, help="Path to working branch checkout (contains queue/)")
    parser.add_argument("--target-dir", required=True, help="Path to main branch checkout")
    parser.add_argument("--today", default=None, help="Override date YYYY-MM-DD (default: today in Asia/Taipei)")
    parser.add_argument("--dry-run", action="store_true", help="Simulate without modifying files")
    parser.add_argument("--summary-out", default=None, help="Optional file path to write publish commit summary")
    args = parser.parse_args()

    today = get_today_taipei(args.today)
    source_dir = Path(args.source_dir).resolve()
    target_dir = Path(args.target_dir).resolve()
    entries_path = source_dir / QUEUE_ENTRIES_REL

    if not entries_path.exists():
        print(f"[info] 找不到 {entries_path}，無待發布項目。")
        return 0

    all_entries = json.loads(entries_path.read_text(encoding="utf-8"))
    if not isinstance(all_entries, list) or not all_entries:
        print("[info] queue/ebook-entries.json 為空，無待發布項目。")
        return 0

    due = [e for e in all_entries if e.get("date", "9999-99-99") <= today]
    remaining = [e for e in all_entries if e.get("date", "9999-99-99") > today]

    print(f"[date] 台灣日期基準：{today}｜佇列總數：{len(all_entries)}｜今日到期：{len(due)}")
    if not due:
        print("[info] 今天沒有到期稿件，結束。")
        return 0

    for item in due:
        print(f"  -> 到期：{item.get('date')} | {item.get('title')} ({item.get('href')})")

    inserted = update_reports_data(target_dir / REPORTS_DATA_REL, due, args.dry_run)
    if not inserted:
        print("[info] 所有到期項目均已在 main 中，僅同步清理佇列。")
        archive_queue_files(source_dir, remaining, due, args.dry_run)
        return 0

    copy_assets(source_dir, target_dir, inserted, args.dry_run)
    sync_index_html(source_dir, target_dir, today, args.dry_run)
    archive_queue_files(source_dir, remaining, inserted, args.dry_run)

    titles = "、".join(e.get("title", "") for e in inserted)
    commit_msg = f"publish: 上線電子書首頁入口《{titles}》"
    print(f"[done] {'(DRY-RUN) ' if args.dry_run else ''}預計發布訊息：{commit_msg}")

    if args.summary_out and not args.dry_run:
        Path(args.summary_out).write_text(commit_msg, encoding="utf-8")

    return 0


if __name__ == "__main__":
    sys.exit(main())
