# 📚 Jack 的学习笔记 · lzd1221.github.io

个人学习笔记博客（Hugo 静态站，托管于 GitHub Pages）：把学习仓库里的 Markdown 笔记整理成**可在网页直接阅读的文章**。

## 博客分区

| 分区 | 来源仓库 | 文章数 |
|---|---|---|
| 🧠 [LLM 大模型学习笔记](https://lzd1221.github.io/llm/) | [llm-learning-notes](https://github.com/lzd1221/llm-learning-notes) | 19 |
| 📈 [A 股量化与交易学习](https://lzd1221.github.io/quant/) | [a-share-learning-journal](https://github.com/lzd1221/a-share-learning-journal) · [quant-learning](https://github.com/lzd1221/quant-learning) | 4 |
| 🎯 [Uplift 增量建模](https://lzd1221.github.io/causal/) | [uplift-learning-path](https://github.com/lzd1221/uplift-learning-path) | 10 |
| 🤖 [具身智能学习总结](https://lzd1221.github.io/embodied/) | [every-embodied-summary](https://github.com/lzd1221/every-embodied-summary) | 24 |
| 🖼️ [深度学习课程 CS231n](https://lzd1221.github.io/cv/) | [my_cs231n](https://github.com/lzd1221/my_cs231n)（Notebook 仓库导览） | — |

> 源仓库多数为**私有**；正文已在博客公开可读，仓库链接需登录 GitHub 查看原始提交。

## 目录说明

本仓库直接存放 **Hugo 构建产物**（即 `_blog-hugo/public/` 内容）。博客源码、内容与构建脚本位于本地 `D:\dSH_project\_blog-hugo\`（不在本仓库中）。

- `index.html` — 首页（最近文章 / 主题分区 / 配套仓库卡片）
- `llm/ quant/ causal/ embodied/ cv/` — 分区列表页
- `llm/…/、causal/…/` 等子目录 — 每篇文章（URL = `/分区/篇目/`）
- `tags/` — 标签聚合页；`archive/` — 全部文章
- `index.xml` — RSS；`sitemap.xml` / `robots.txt` — 站点地图与 SEO

## 更新流程（本地）

```bash
cd D:\dSH_project\_blog-hugo

# 1) 从学习仓库克隆重新导入笔记（读取各文件最近提交日期；无本地克隆的仓库跳过）
node import.mjs

# 2) 构建（Hugo 位于 D:\dSH_project\.tools\hugo\hugo.exe）
& 'D:\dSH_project\.tools\hugo\hugo.exe' -s . --gc --cleanDestinationDir

# 3) 校验产物，再同步 public/ 到本仓库根目录并提交推送
node validate-hugo.mjs
```
