# Agent 工作規則（KLIO）

## 一個主題一個 commit

- 每個 agent 只負責 `drafts/<主題>/` 底下的一個主題，不要順手改其他主題或全站檔案（`index.html`、`assets/`、`reports/`）。若真的需要改共用檔，先問使用者。
- 工作告一段落（例如 mockup 完成一版、草稿補完一節）就立刻用腳本單獨 commit 該主題：

  ```powershell
  powershell -ExecutionPolicy Bypass -File drafts/commit-topic.ps1 -Topic <主題資料夾> -Message "<這次做了什麼>"
  ```

  - 預設 type 是 `feat`，可加 `-Type fix|chore|docs|style`。
  - 腳本只會 commit 該主題資料夾，其他主題未 commit 的變動不受影響。
  - 腳本拒絕在 `main` 上執行；`main` 只用來發布。
- 不要 commit 其他 agent 或其他主題的未完成變動；看到別的主題有變動，回報給使用者即可。

## 發布到 main 的規範

- **每次發布只留單一最終版 commit**：`main` 只記錄正式上線的最終結果，不可把開發分支的多個中間過程 commits 直接 merge 或逐筆 cherry-pick 上去；必須壓縮（squash）成單一個 commit，訊息以 `publish: <本次發布摘要>` 開頭（線上緊急小修可用 `fix: <修正摘要>`）。
- **每次發布必同步更新 `new.html`（更新日誌）**：凡影響使用者可見內容、工具功能、首頁入口或閱讀體驗的 `publish:`（或重大體驗 `fix:`），**同一個 commit 必須在 `main` 的 `new.html` 頂端補上一則人話更新紀錄**（含發布日期、簡短標題與頁面連結；禁止寫入 commit、腳本名稱或內部架構術語）。
- **只帶要發布的範圍**：若只發布單一主題（例如 `tools/` 或單篇專題），推上前務必檢查 `git diff --stat origin/main..HEAD`，確認未混入 `drafts/` 或其他未完成主題。
- **多 agent 並行時避免切動主工作區**：若同 repo 有其他對話正在開發分支作業，用獨立 `git worktree` 操作 `main` 發布並在推完後移除，避免干擾主工作區分支與未存檔變動。

## Mockup 優先

- 使用者看 mockup 才能判斷，不看長篇文字企劃。視覺或互動的提案直接做成 `drafts/<主題>/mockup.html`。
- 每次交付前都要用手機寬度（390 px）和桌機寬度實際檢查，使用者主要用手機瀏覽。
