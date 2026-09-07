# 📚 Jack 的学习笔记归档 · lzd1221.github.io

个人学习笔记仓库的网页版归档（GitHub Pages 静态站）。

收录的学习笔记仓库（按主题分类）：

| 主题 | 仓库 | 说明 |
|---|---|---|
| 🧠 大模型 / LLM | [llm-learning-notes](https://github.com/lzd1221/llm-learning-notes) | 面向广告算法工程师的 LLM 学习路线与实践笔记 |
| 📈 A 股量化 | [quant-learning](https://github.com/lzd1221/quant-learning) | A 股量化学习环境（数据/回测/策略） |
| 📈 A 股学习日志 | [a-share-learning-journal](https://github.com/lzd1221/a-share-learning-journal) | 模拟盘清单/路线图/每日交易日志 |
| 🎯 因果推断 | [uplift-learning-path](https://github.com/lzd1221/uplift-learning-path) | Uplift 增量建模 8 周路线 + 讲义 + 自实现 |
| 🤖 具身智能 | [every-embodied-summary](https://github.com/lzd1221/every-embodied-summary) | Datawhale every-embodied 中文总结 |
| 🖼️ 深度学习课程 | [my_cs231n](https://github.com/lzd1221/my_cs231n) | 斯坦福 CS231n 作业笔记（Jupyter） |

> 多数笔记仓库为**私有**，未登录 GitHub 时访问链接会跳转登录页。

## 站点结构

- `index.html` — 首页：分类筛选 + 搜索 + 仓库卡片
- `notes/<仓库名>.html` — 每个仓库的详情页：概览 + 章节导航（直达 GitHub 文件）
- `style.css` / `app.js` — 样式与首页筛选/搜索
- `sitemap.txt` — 站点地图

## 本地重新生成

```bash
# 内容数据：../_bloggen/data.mjs（手工整理）
# 生成器：../_bloggen/generate.mjs
cd ../_bloggen
node generate.mjs   # 重新生成 index.html 与 notes/*.html
node validate.mjs   # 校验内部链接与标签配对
```

无第三方依赖，直接静态托管于 GitHub Pages（用户站点仓库：`<username>.github.io`）。
