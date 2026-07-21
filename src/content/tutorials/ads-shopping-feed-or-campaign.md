---
title: "Shopping 跑不动：到底该修 Feed，还是修 Campaign？"
excerpt: "从可投资格、商品理解、拍卖进入、点击承接和利润结果逐层定位，避免在错误层优化。"
category: "ads"
contentType: "diagnostic"
level: "diagnostic"
pillar: "Shopping 与 Feed 诊断"
tags: ["Shopping", "Feed", "商品匹配"]
relatedArticles: ["ads-case-shopping-search-migration", "ads-channel-portfolio-pmax-shopping-search", "feed-no-impressions-diagnostic-tree"]
relatedResources: []
readTime: "8 min"
publishedAt: 2026-07-21
updatedAt: 2026-07-21
evidenceType: "verification-playbook"
freshness: "verify-before-use"
privacyReviewed: true
featured: false
draft: false
---

Shopping 没曝光、点击贵或转化差，并不都属于 campaign 问题。商品广告的流量入口由商品数据、资格、拍卖与页面共同决定；没有先分层，改预算和出价只会把上游缺陷放大。

## 先做判断

先问商品是否能投、系统是否理解、是否有资格进入正确拍卖，再问出价是否足够。若主力商品被拒登、价格库存不同步或标题缺少关键属性，campaign 再精细也无法创造合格曝光。若商品曝光与点击正常、购买却弱，优先检查价格竞争力、页面承接和利润，而不是继续堆 Feed 关键词。

Feed 与 campaign 的边界可以这样理解：Feed 决定“我是谁、能匹配什么、展示什么”，campaign 决定“哪些商品进入、以什么目标和预算竞争”。落地页则决定点击后承诺是否被兑现。

## 五段定位法

**资格段**：看商品是否有效、处理是否新鲜、拒登是否集中在主力品、站点和 Feed 的价格库存是否一致。失败时先修商品或合规根因。

**理解段**：检查标题、描述、类目、品牌、标识符、图片与变体能否准确表达商品。不是字段越多越好，而是关键属性完整且与页面一致。

**拍卖段**：商品可投却没展示，再看预算、出价目标、竞争、商品分组和 campaign 重叠。先确认需求存在，再讨论提高出价。

**点击段**：有展示无点击，比较图片、价格、促销、标题前部信息与同场竞品。不要用 Search 文案思维硬套商品广告。

**交易段**：点击后无购买，查广告所见商品与落地商品、默认变体、库存、运费、移动端体验和信任证据。最后才结合毛利决定是否值得继续争夺。

若诊断需要回退到更可读的组合，可参考[Shopping 与 Search 迁移复合案例](/tutorials/ads-case-shopping-search-migration/)；三类 campaign 的角色见[PMax、Shopping、Search 组合指南](/tutorials/ads-channel-portfolio-pmax-shopping-search/)。

若问题停在商品资格、抓取或语义理解层，直接转到[Shopping 商品无展示诊断树](/tutorials/feed-no-impressions-diagnostic-tree/)，不要继续在 Campaign 内反复调参。

## 证据归属表

“商品不活跃、抓取错误、价格不一致”属于 Feed/GMC；“活跃但无展示、预算分配不合理、目标过紧”更偏 campaign；“点击后掉单、默认变体错误、运费突现”属于页面与交易；“销售有但不赚钱”属于单位经济。一次只把问题交给一个主责层，并写下跨层依赖。

## 常见误判

- 把所有低展示都归因于出价，不先看商品资格与搜索需求。
- 为提高匹配在标题堆词，破坏可读性或与站点页面不一致。
- 看到商品有点击就认为 Feed 没问题，忽略图片、价格和变体表达吸引了错误意图。
- 用全目录平均 ROAS 决定加预算，掩盖少数商品贡献与低毛利订单。

## 验证清单

- [ ] 主力商品资格、处理状态、价格、库存、链接与移动链接已抽样核对。
- [ ] 商品核心属性能在 Feed 和落地页一致表达，没有虚构或过期信息。
- [ ] 曝光、点击与转化按商品分层，而非只看 campaign 平均。
- [ ] 预算、目标、商品分组和其他 Shopping/PMax 重叠已检查。
- [ ] 真实移动端点击到结账路径已完成，并核对默认变体与运费。
- [ ] 继续投放的决定建立在贡献利润与库存容量上。

## 适用边界

该方法适合依赖 Merchant Center 商品数据的 Shopping 与 PMax 商品流量。具体必填字段、审核政策、诊断入口和竞价关系可能变化，执行前需回查官方最新文档。服务、定制报价或无法在线直接交易的业务不应硬套商品广告逻辑；若商品资格本身不适合，应先选择正确广告路径，而不是通过技术规避审核。
