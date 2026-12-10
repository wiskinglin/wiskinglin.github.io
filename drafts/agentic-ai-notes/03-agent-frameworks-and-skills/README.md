# 主題 3：從硬體與軟體工具往上延伸 → Agent 框架、工作資料夾規範與官方課程技能

> **最後更新**：2026-12-10
> **本資料夾定位**：承接 [`02-local-hardware-and-apps/`](../02-local-hardware-and-apps/)（硬體裝置 → 本地端應用 App），往上延伸到 **Agent 框架生態、跨平台工作資料夾與 Skill 標準**，並從 **Google / Anthropic / OpenAI / GitHub 官方線上課程與認證**反推 2026 年必備的核心技能。

---

## 一、資料夾內容總覽

| 檔案 | 定位與核心內容 |
| :--- | :--- |
| [agent-ecosystem.md](./agent-ecosystem.md) | 拆解主流 Agent 框架兩大陣營：**寫程式開發派**（Claude Code / Codex / Cursor / Antigravity / GitHub Agent HQ）vs. **全天候個人代理派**（OpenClaw / Hermes Agent / Meta Muse）的四層骨架 |
| [workspace-and-skills.md](./workspace-and-skills.md) | 各家工作資料夾規範總比較（`AGENTS.md`、`CLAUDE.md`、`GEMINI.md`、`SKILL.md` 漸進式揭露、Hooks 決定性防呆、Subagents 隔離視窗）與個人最小可行配置 |
| [official-courses-and-certs.md](./official-courses-and-certs.md) | **Google / Anthropic (Claude) / OpenAI / GitHub 官方線上課程與認證盤點**，拆解各家考綱並歸納五大共通必備技能（Context Engineering、MCP/Skills、Evals/TDD、Guardrails、Ops/Cost） |

---

## 二、與主題 2 的串接脈絡（硬體 → 軟體工具 → 框架與 Skill）

1. **底層硬體**（主題 2 `hardware-devices.md`）：決定算力與隱私邊界（手邊 RTX 3060 6GB 當手腳，或 Mac mini / DGX Spark 跑 24/7）。
2. **本地軟體工具**（主題 2 `local-llm-apps.md`、`local-multimodal-apps.md`）：透過 Ollama / LM Studio / Draw Things / Whisper 把硬體能力包裝成 API 或 CLI。
3. **上層 Agent 框架、Skill 與能力模型**（本資料夾）：用 `AGENTS.md` 寫規矩、用 `SKILL.md` 封裝步驟、用 MCP / Hooks 串接工具與防呆，並對照四大廠官方課程持續補齊五項核心工程能力。
