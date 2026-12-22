# TaitLab

TaitLab 个人品牌官网 —— 纯静态站点，无构建依赖。

TaitLab 是个人品牌名称，站点用于展示旗下 App 项目（当前为 [ScanQR](projects/scanqr/index.html)，后续会加入更多项目）。

## 目录结构

```text
.
├── index.html                  # 品牌首页（项目 / 流程 / 技术栈 / 设计原则 / 反馈 / 动态 / 联系）
├── projects/
│   └── scanqr/index.html       # ScanQR 项目页（功能 / 对比 / 场景 / FAQ / 版本历史）
├── privacy_policy.html         # ScanQR 隐私政策（中文）
├── privacy_policy.en-US.html   # ScanQR 隐私政策（英文）
├── 404.html                    # 404 页面
└── assets/
    ├── css/main.css            # 全站共享样式
    └── js/main.js              # 滚动渐入动画
```

## 本地预览

无需安装任何依赖，任选一种静态服务：

```bash
python3 -m http.server 4000
# 或
npx serve .
```

访问 `http://127.0.0.1:4000`。

## 新增项目

1. 复制 `projects/scanqr/` 为 `projects/<新项目名>/`，替换文案；
2. 在首页「项目作品」网格中新增一张项目卡片。

## 部署

推送到 `main` 后由 GitHub Actions（`.github/workflows/pages-deploy.yml`）自动发布到 GitHub Pages。

## License

内容以 [MIT](LICENSE) 许可发布。
# taitlab
