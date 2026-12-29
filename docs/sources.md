# 工程与素材来源

本清单对应 SHA256SUMS.txt 中列出的文件。题面、教学起点、玩法、程序、造型、测试、文档与回放由本项目使用 OpenAI Codex 辅助设计、编写或生成。以下依赖与工具单列。

## 项目文件与可复核路径

| 文件或目录 | 内容与生成方式 | 复核方式 |
|---|---|---|
| README.md、docs/ | 中文开发题、启动要求、试玩评分、改版和来源记录 | 对照 R01 至 R12 与试玩步骤 |
| starter/ 中除 vendor 外的文件 | 为本题单独制作的四件商品教学工程 | 打开入口，查看 counter.js 生成模型、main.js 处理选品 |
| reference/index.html、style.css、main.js、economy.js、guest-lines.js | 界面、数据规则、排队、库存、账本、对话与保存 | 首局用文档所列操作复算收款，复查 tests/ |
| reference/ 中 geometry、island、islanders、promenade、plush、plush-eyes、bunny、cocoa 系列、duck、kitten、winter 脚本 | 本项目以几何体、材质、着色器和骨架节点构建场景与六只毛绒角色，造型设计阶段使用过项目自制生成式概念图，概念图不随包分发 | 检查模型创建函数，进入岛友见面会切换六个角色 |
| reference/ 中 sky、icons、faces、gift、bake、drink、route 脚本 | 天空、SVG 物品与界面符号、头像定位、点心和三类委托 | 检查矢量路径、拼块定义与交互流程 |
| reference/neighbors.png、art/render-portraits.cjs | 从六只 PlayCanvas 模型渲染的 3×2 透明头像图集及生成脚本 | 见下方复算步骤 |
| reference/island.webp、doll1.webp 至 doll6.webp | 本项目较早构建的 PlayCanvas 场景和六只角色的画布帧，作为 WebGL 不可用时的静态回退 | 与店铺和角色预览对照。静态场景不反映新加入的动态屋檐灯 |
| reference/tests/、evidence/ | 本项目的 Node.js 规则测试、实际输出和离线浏览器截图 | 按 README 重跑，时间、布局边缘像素和动态姿态可能不同 |

本题包没有随附背景音乐、外部音频文件、账号数据或第三方模型包。按钮和收款的短音效由 main.js 中的 Web Audio 振荡器生成。中文界面按设备选用本机字体，系统字体不随包分发。

## 第三方依赖

- PlayCanvas Engine v2.25.0，revision ef8f7b4，PlayCanvas Ltd.。[上游版本](https://github.com/playcanvas/engine/tree/v2.25.0)。starter/vendor 和 reference/vendor 都含 playcanvas.min.js 和 MIT 许可原文 LICENSE。保留版权与许可通知。
- Nunito，The Nunito Project Authors。[字体项目](https://github.com/googlefonts/nunito)。reference/vendor/nunito.woff2 用于界面字形，附 SIL Open Font License 1.1 原文 OFL.txt。保留许可与著作权声明，字体文件不单独售卖。
- Chrome、Chromium、Node.js、Playwright 与可选的 Python 是开发或复验工具，不随包分发。复算头像用 Node.js 24.15.0、Playwright 1.62.1 和支持 WebGL 2 的 Chromium。在工程根目录运行以下命令，或通过进程环境变量 CHROME_PATH 指定 Chrome。输出在 art/neighbors.png，不覆盖游戏采用的 reference/neighbors.png。比较顺序、尺寸、构图和透明边界，GPU 不同会产生细微像素差异。

```sh
node art/render-portraits.cjs reference
```

## 约定用途

本说明仅针对本题包。依订单和平台约定，付款后交付方可处分的交付成果权利归买方，允许复制、改写、加工以及用于 AI 模型训练、评测。第三方依赖继续按随附原文许可提供，不转让第三方组件的独占权。若只需训练样本，可将 vendor 依赖作为运行环境单独保存。未随包分发的工具、素材和其他作品不在交付范围内。

## 可复核的依赖来源

| 文件 | 来源及核对方式 |
|---|---|
| 两个 vendor 目录的 playcanvas.min.js 和 LICENSE | 对照 [2.25.0 发行文件](https://cdn.jsdelivr.net/npm/playcanvas@2.25.0/build/playcanvas.min.js) 和 [MIT 许可](https://github.com/playcanvas/engine/blob/v2.25.0/LICENSE)。两个副本与核对时的上游文件分别逐字节相同。 |
| reference/vendor/nunito.woff2 | 来自 [Nunito 可变字体](https://github.com/google/fonts/tree/main/ofl/nunito) 的本项目定重子集。原始文件 Nunito[wght].ttf 的 SHA-256 为 bb55a5ca5c2042335b3991af27c4d0705d0ef41cac6164ac737fd8f2a1e85207。使用 fontTools 4.55.3 实例化 wght=950，保留数字、大小写英文字母及下列符号，导出 WOFF2。重新生成时 72 个字符的轮廓与字宽均一致，容器时间戳和压缩字节可能有差异。 |
| reference/vendor/OFL.txt | 与 [Nunito OFL 原文](https://github.com/google/fonts/blob/main/ofl/nunito/OFL.txt) 逐字节相同。子集保留字体版权信息。 |
| evidence/audit.cjs、ledger.json、ui.json 及 TXT 和 PNG | 项目自编复算工具与本地经营模拟输出。账本和观察值来自空白测试档，不含真实交易、真实顾客或玩家账号。程序运行不读取外部数据库。 |

字体子集采用的字符如下。fontTools 只用于核对字体，游戏和验收不依赖它。

~~~text
0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz+-/.,:!%x?~
~~~

依赖按各自许可随包提供。用于模型训练时，可将独立创作的题面、玩法和自有代码作为训练内容，另放引擎与字体作为运行依赖。源文件和完整许可应一并保留。图集的运行副本位于 reference/neighbors.png，生成脚本另写入 art/neighbors.png。若希望保持校验清单不变，请在副本中重渲染。
