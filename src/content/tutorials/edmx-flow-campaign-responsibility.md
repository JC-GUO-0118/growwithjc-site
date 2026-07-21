---
title: "Flow 和 Campaign 都在发邮件，责任却完全不同"
excerpt: "自动化负责稳定承接可识别事件，Campaign 负责主动经营当下机会；边界不清会造成重复触达与错误归因。"
category: "edm"
contentType: "diagnostic"
level: "diagnostic"
pillar: "Flow 与 Campaign 分工"
tags:
  - "Flow"
  - "Campaign"
  - "责任边界"
relatedArticles:
  - "edmx-minimum-retention-system"
  - "edmx-weekly-review-signal-chain"
relatedResources: []
readTime: "8 min"
publishedAt: 2026-07-21
updatedAt: 2026-07-21
evidenceType: "operating-framework"
freshness: "principle"
privacyReviewed: true
featured: false
draft: false
---


**直接判断：Flow 应承接稳定、可识别的用户事件；Campaign 应承接当下、需要人工判断的经营机会。两者不是“自动”和“手动”的简单区别，而是不同责任。**

很多团队的后台同时跑着 Welcome、Browse、Cart、Post-purchase，又每周给大名单发活动。只要收入还能显示，就很少有人追问：同一个订单到底是哪个动作创造的？用户是否在一天内收到了互相冲突的信息？Campaign 是否只是在重复 Flow 已经承担的工作？

## 先做判断

先用一句话划界：可重复事件、稳定规则、明确退出条件，优先交给 Flow；需要结合库存、利润、活动节奏和市场判断的主动触达，交给 Campaign。若一个动作每次都要人工改人群和逻辑，它可能还不适合自动化；若同一类事件每周手工重复，说明应该沉淀为 Flow。

任何发送都必须有唯一的主要目标。欢迎教育、放弃挽回、购后服务、节点促销不能同时抢一个用户的注意力。责任划分的目的，是让用户在同一时刻只接收到最相关的一条主线。

## 诊断与决策框架

用四个问题判断归属。

第一，触发原因是否稳定？“完成订阅”“加购后离开”“订单完成”是稳定事件；“本周需要处理某批库存”是经营情境。

第二，内容承诺是否长期有效？长期有效的服务说明、使用教育适合自动化；价格、库存、时效和活动条款经常变化，Campaign 更容易在发送前重新核验。

第三，是否能定义退出条件？用户完成购买、取消订阅、进入服务异常状态后必须退出原路径。无法可靠退出的 Flow 会制造冒犯。

第四，谁为结果负责？Flow 的 owner 应负责触发、互斥、内容有效期和持续表现；Campaign owner 负责本次商业目标、名单选择、承诺一致、发送节奏和复盘。工具管理员不等于业务负责人。

建立“冲突优先级”也很关键：交易与服务通知优先于营销；高意图事件优先于普通促销；近期已购买用户通常应退出同类拉新优惠。发送频控应横跨 Flow 与 Campaign，而不是各自计算。

## 常见误判

- Flow 上线后永久不动。优惠、链接、库存和生命周期假设都会过期。
- Campaign 收入高就证明活动有效。它可能截获了 Flow 或自然购买本来会产生的订单。
- 为避免冲突而把所有发送交给一个人手工操作。这样只是把规则问题变成人力瓶颈。
- 把交易邮件塞进大量促销内容。服务信息的清晰与及时是第一责任。

## 验证清单

- 每条 Flow 和 Campaign 都有唯一主要目标与 owner。
- Flow 有触发、延迟、退出、互斥和内容有效期。
- Campaign 发送前核验库存、价格、优惠、落地页和排除人群。
- 全局频控能同时看到自动化与主动发送。
- 归因报告能标记触达重叠，不把最后一次点击当全部功劳。
- 每月能找到应该停用、合并或转为自动化的动作。

## 适用边界

本文适合同时运行自动化与主动活动的电商团队。极低频业务可以先用少量人工 Campaign 验证规则，再自动化；交易与服务通知还受平台和法规约束，不能仅按营销优先级处理。

用 [最低可用留存系统](/tutorials/edmx-minimum-retention-system/) 补齐基础责任，再用 [EDM 周复盘信号链](/tutorials/edmx-weekly-review-signal-chain/) 检查两类发送是否真的产生增量。
