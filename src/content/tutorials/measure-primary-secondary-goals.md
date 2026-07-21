---
title: "Primary 与 Secondary 不是标签，而是自动出价的输入闸门"
excerpt: "先把商业结果、过程信号和备用追踪分开，再决定哪些动作可以进入出价。转化动作越多，不代表算法看得越清楚。"
category: "measurement"
contentType: "guide"
level: "diagnostic"
pillar: "转化目标治理"
tags:
  - "Primary"
  - "Secondary"
  - "转化目标"
  - "自动出价"
relatedArticles:
  - "measure-data-before-smart-bidding"
  - "measure-composite-lead-quality-blindspot"
relatedResources: []
readTime: "8 min"
publishedAt: 2026-07-21
updatedAt: 2026-07-21
evidenceType: "operating-framework"
freshness: "verify-before-use"
privacyReviewed: true
featured: false
draft: false
---


**直接判断：Primary 的本质是“允许平台据此出价”，Secondary 的本质是“先观察，不让它改方向”。** 把加购、开始结账、表单提交、购买、离线成交全部设成 Primary，并不会让算法更聪明，只会把价值不同的动作压成一团噪声。

## 先做判断

先问一个比设置更重要的问题：如果明天平台把更多预算投向最容易产生这个动作的人，业务会更接近收入还是更远？答案明确接近真实收入的动作，才有资格进入 Primary 候选；只能表示兴趣或流程进度的动作，通常先放 Secondary；与业务结果弱相关的浏览、停留、滚动等行为，不应因为“有数据”就被包装成转化。

Primary 与 Secondary 还必须放到具体 campaign 目标里检查。账户层默认目标正确，不代表每个 campaign 都继承正确；某个动作本身是 Primary，也不代表它一定被当前 campaign 用于出价。最终证据不是动作列表，而是“这个 campaign 此刻实际优化哪些动作”的回读。

## 决策框架

用“结果深度 × 信号质量 × 可用密度”三轴判断：

- **结果深度**：购买、有效成交、有效预约等接近商业结果；加购、开始结账、下载等只是代理信号。
- **信号质量**：动作是否唯一、稳定、可去重，价值是否动态且可信，测试与垃圾数据是否被排除。
- **可用密度**：深层结果是否在合理观察周期内持续产生，足以让当前结构学习，而不是偶尔出现一次。

优先顺序是：先提高深层结果的采集质量，再合并过度拆分的结构，最后才考虑把更上游动作临时用于特定 campaign。代理信号如果进入 Primary，必须写明退出条件，例如深层结果恢复稳定后切回，并用实验或分阶段观察验证，而不是永久默认。

对线索业务，还要避免“表单提交就是最终结果”的偷换。若后端能区分有效线索与真实成交，应把下游结果至少作为 Secondary 回传；具体盲点见[只优化表单数量为什么会选错流量](/tutorials/measure-composite-lead-quality-blindspot/)。切换自动策略前，可先用[数据先于自动出价](/tutorials/measure-data-before-smart-bidding/)检查输入是否合格。

## 常见误判

- “微转化量大，所以更适合 Primary。”量大只解决密度，不解决方向是否正确。
- “Secondary 没有价值。”它适合漏斗诊断、备用追踪、离线阶段观察和数据质量对照。
- “同一个 purchase 多建几个 Primary 更保险。”若它们记录同一业务事件，结果更可能是重复学习。
- “把旧动作改名就完成治理。”动作的来源、计数、价值、目标归属和 campaign 实际采用状态都要回读。
- “平台推荐开启就等于适合业务。”推荐项不能替代商业目标与后端事实。

## 验证清单

- [ ] 每个转化动作都有业务定义、负责人和唯一事件条件。
- [ ] Primary 列表只包含可接受的出价目标。
- [ ] Micro、备用导入和诊断动作默认处于观察角色，例外有书面理由。
- [ ] 账户默认目标与 campaign 特定目标分别回读。
- [ ] 同一业务结果不存在多个 Primary 来源同时计入。
- [ ] 更换 Primary 前后保留时间点、预期、停止条件和对照证据。

## 适用边界

本文适用于需要用 Google Ads 转化目标驱动自动出价的电商、线索和订阅业务。Primary、Secondary、目标类别与 campaign 继承机制属于平台时效内容，执行前必须核对当前官方定义和账户界面。若业务没有稳定的下游结果、样本非常稀疏或销售周期超出平台可用回传范围，应先改善数据管道与结构，不应把任何高频行为草率升级成“真实结果”。
