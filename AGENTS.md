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

## Mockup 優先

- 使用者看 mockup 才能判斷，不看長篇文字企劃。視覺或互動的提案直接做成 `drafts/<主題>/mockup.html`。
- 每次交付前都要用手機寬度（390 px）和桌機寬度實際檢查，使用者主要用手機瀏覽。
