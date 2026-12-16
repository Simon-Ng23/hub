# Simon's Teaching & Training Hub

极简静态教学工具总主页（Phase 1），托管于 GitHub Pages，纯前端零后端依赖。

## 目录结构

```text
simon-hub/
├── index.html                      # 总导航页（浅色/深色切换 + 三大板块）
├── .nojekyll                       # 禁用 GitHub Pages Jekyll 预处理
├── .gitignore
└── tools/
    ├── game-hub/index.html         # Classroom Game Hub
    ├── dare-draw/index.html        # Classroom Dare Draw V2
    ├── activity-hub/index.html     # Classroom Activity Hub（静态版：内置 6 套词库 + 临时粘贴）
    ├── lexiprism/index.html        # LexiPrism · 多维语料库（手动配置 Supabase URL/Key）
    ├── story-bank/index.html       # Speaking Story Bank V4
    ├── expression-lab/index.html   # Speaking Expression Lab
    └── practice-framework/index.html # Practice Design Framework
```

## 本地预览

直接双击根目录 `index.html`，或在项目目录运行：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。
