# 浮岛便利店 · 星灯节

中等难度的 PlayCanvas 经营模拟开发题。一道题，一家店，七个营业日。

[题面](docs/brief.md) · [教学起点](starter/index.html) · [参考成品](reference/index.html) · [评分表](docs/playtest.md) · [逐项复验单](docs/verification.md) · [来源与授权](docs/sources.md)

请先解压整个工程再运行。HTML 入口应在本地浏览器打开，仓库的代码预览页不能直接试玩。

## 给作答者

在空目录放入 [题面](docs/brief.md) 与完整的 [starter/](starter/README.md)，保留 docs/brief.md 和 starter/ 两条相对路径。只向作答者分发这两部分。请隔离保存评审目录，避免答卷提前读取参考解。起始工程是独立整理的教学脚手架。解压后打开 starter/index.html，切换草莓牛奶、菠萝包、蜜桃汽水和饭团，确认模型与进价、售价同步变化。

## 给评审

保留文件相对位置，打开 reference/index.html。不需要账号、联网、外部服务或构建。复验环境为 Windows、Google Chrome 159.0.8154.113、PlayCanvas Engine 2.25.0。三维部分需要 WebGL 2，关闭 WebGL 会切换到静态图，不能用该模式验收 3D 动作。浏览器未开放本地存储时，进度只保留在当前页面。请用独立的测试环境重现首局数据。

- 先按 [试玩与评分](docs/playtest.md) 核对 R01 至 R12。按玩家可见行为打分，单独记录未测项目。
- 在 reference 目录使用 Node.js 24.15.0 运行下方命令。规则测试独立于浏览器，无需安装第三方模块。详细记录见 [本次测试输出](evidence/rules.txt)。
- [改版与复验记录](docs/iterations.md) 区分规则回放、浏览器操作与未测范围。[来源与许可](docs/sources.md) 登记工程、依赖、图像与证据。校验清单 SHA256SUMS.txt 使用相对于根目录的路径，不含清单本身。
- evidence/starter.png 展示答题起点。evidence/refcounter.png、evidence/refpuzzle.png 分别展示营业和拼盒。evidence/seven-result.png 是静态兼容模式下七天回放结束时的界面。

```sh
node --test --test-reporter=tap tests/*.cjs
```

首次体验建议选择「礼盒小铺」。奶糖要一个菠萝包和一瓶蜜桃汽水。可以先拼礼盒，也可以直接放货。点已放商品即可撤回。点收款才成交。点顶部星灯目标可查看当天进度和已解锁的帮助。

## 额外复算与文件完整性

[浏览器实测台账](evidence/ledger.json)记录三个完整周和一次破产。进入工程根目录运行以下命令。复算仅用 Node.js 标准库和本地参考规则。预期最后一行显示 26/26，逐日核对失败会以非零状态退出。

~~~sh
node evidence/audit.cjs
~~~

在工程根目录用 Windows PowerShell 核对清单。校验前不要改动文件或转换换行符。使用 Git 检出时请保留原始行尾。校验清单不含清单自身。

~~~powershell
$records = Get-Content -LiteralPath .\SHA256SUMS.txt
foreach ($line in $records) {
  $digest, $rel = $line -split '  ', 2
  if ((Get-FileHash -Algorithm SHA256 -LiteralPath $rel -ErrorAction Stop).Hash -ne $digest) {
    throw "Mismatch $rel"
  }
}
Write-Output "$($records.Count) files verified"
~~~

题面给出初始数据，商品需求由本地规则与种子生成。固定首局要用新的浏览器配置或独立临时会话。请勿清除已有玩家进度。详细分支与[自测记录](docs/verification.md)相互对应。
