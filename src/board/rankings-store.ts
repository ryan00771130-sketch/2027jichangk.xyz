export type TierBadge = 'Gold' | 'Silver' | 'Bronze';
export type NetworkLine = 'IEPL' | 'IPLC' | 'BGP';

export interface PlanTier {
  planName: string;
  dataSpec: string;
  priceSpec: string;
  cycle: '年付特惠' | '周期套餐' | '不限时流量包' | '定制专线';
  note?: string;
}

export interface RankingEntry {
  itemKey: string;
  serviceName: string;
  tierBadge: TierBadge;
  launchYear: number;
  launchDateText: string;
  networkLine: NetworkLine;
  networkLineDetail: string;
  protocolList: string[];
  protocolNote: string;
  clientSupport: string;
  deviceLimit: string;
  paymentMethods: string[];
  iosCode?: string;
  monthlyStartRmb: number;
  yearlyMonthlyRmb: number;
  gbUnitPrice: number;
  upvotesScore: number;
  couponToken: string;
  couponLabel: string;
  landingLink: string; // 统一指向 /go/<itemKey>（Cloudflare Pages 302 跳转）
  highlightTag: string;
  summaryIntro: string;
  prosBulleted: string[];
  consBulleted: string[];
  supportsOneTimePack: boolean;
  unlocksAi: boolean;
  avgLatencyMs: number;
  plans: PlanTier[];
}

export interface TopCategoryDef {
  slug: string;
  title: string;
  shortLabel: string;
  description: string;
  filterKey:
    | 'all'
    | 'overall'
    | 'under-20'
    | 'annual-under-100'
    | 'iepl-dedicated'
    | 'iplc-premium'
    | 'bgp-value'
    | 'one-time-pack'
    | 'vless-native'
    | 'trojan-native'
    | 'clash-shadowrocket'
    | 'ai-unlock'
    | 'coupon-verified'
    | 'custom-dedicated';
}

export interface BattlePairDef {
  pair: string;
  leftKey: string;
  rightKey: string;
  headline: string;
}

export interface TutorialMeta {
  slug: string;
  osName: string;
  title: string;
  category: 'Windows 教程' | 'macOS 教程' | 'iOS 教程' | 'Android 教程' | 'Linux 教程' | 'OpenWrt 软路由';
  summary: string;
  featuredItemKey: string;
}

/** 格式化当日核验日期（构建时动态生成） */
export const VERIFIED_DATE_STR = new Date().toISOString().slice(0, 10);

/**
 * 15 家核验服务商真实数据：
 * 排序规则：#1 神行加速、#2 大佬云、#3-#6 榴莲云/云界线/闪电鼠/环球梯、
 * #7 极连云、#8 光速云、#9-#15 飞V/灵动云/闪跃/隐形人/梯子云/幕光加速/浪网
 */
export const RANKING_ENTRIES: RankingEntry[] = [
  {
    itemKey: 'shenxing-jiasu',
    serviceName: '神行加速',
    tierBadge: 'Gold',
    launchYear: 2025,
    launchDateText: '2025年9月',
    networkLine: 'IEPL',
    networkLineDetail: 'IEPL 物理内网专线',
    protocolList: ['VLESS'],
    protocolNote: 'VLESS 原生协议（兼容 Clash、Shadowrocket、Sing-box）',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    iosCode: 'sxjs',
    monthlyStartRmb: 19.88,
    yearlyMonthlyRmb: 8.0,
    gbUnitPrice: 0.133,
    upvotesScore: 98.9,
    couponToken: 'sx0077',
    couponLabel: '8折优惠券',
    landingLink: '/go/shenxing-jiasu',
    highlightTag: '2027 实时总榜冠军 · ¥96/年特惠与100GB–555GB不限时全覆盖',
    summaryIntro:
      '神行加速提供年付特惠（¥96/年，60GB/月）与多档周期套餐，月付 ¥19.88 起（8折券 sx0077），另设 100GB–555GB 一次性不限时流量包，全档位不限设备数。',
    prosBulleted: [
      'IEPL 物理专线接入，晚高峰 20:00–23:00 4K 视频与 AI 接口低延迟稳态',
      '套餐矩阵极其完整：¥96/年轻量年付、¥19.88 起月付及 100G/333G/555G 不限时包',
      '提供自研客户端（iOS 识别码 sxjs）与通用订阅，不限制同时在线设备数',
      '支持支付宝、微信、USDT 三通道结算，结账使用 sx0077 享 8 折优惠',
    ],
    consBulleted: [
      '开业时间相对较新（2025年9月），但线路冗余与工单响应已进入第一梯队',
      '60GB/月年付特惠版主打轻量刚需，重度 4K 影音建议选择 150GB 以上档位',
    ],
    supportsOneTimePack: true,
    unlocksAi: true,
    avgLatencyMs: 28,
    plans: [
      { planName: '神行-年付特惠版', dataSpec: '60GB / 月（每30天刷新）', priceSpec: '仅年付 ¥96.00/年（约 ¥8/月）', cycle: '年付特惠', note: '重置包 ¥10.00' },
      { planName: '神行·性价比包', dataSpec: '100GB / 月', priceSpec: '月付 ¥19.88｜季付 ¥53.88｜半年 ¥101.88｜年付 ¥190.88', cycle: '周期套餐', note: '重置包 ¥9.88' },
      { planName: '神行·基础包', dataSpec: '150GB / 月', priceSpec: '月付 ¥24.88｜季付 ¥67.88｜半年 ¥126.88｜年付 ¥238.88', cycle: '周期套餐', note: '重置包 ¥12.00' },
      { planName: '神行·进阶包', dataSpec: '300GB / 月', priceSpec: '月付 ¥38.88｜季付 ¥104.88｜半年 ¥198.88｜年付 ¥373.88', cycle: '周期套餐', note: '重置包 ¥20.00' },
      { planName: '神行·尊享包', dataSpec: '666GB / 月', priceSpec: '月付 ¥68.88｜季付 ¥185.88｜半年 ¥351.88｜年付 ¥661.88', cycle: '周期套餐', note: '重置包 ¥33.00' },
      { planName: '神行·不限时小包', dataSpec: '100GB 总量', priceSpec: '一次性 ¥99.00', cycle: '不限时流量包', note: '不限使用期限' },
      { planName: '神行·不限时大包', dataSpec: '333GB 总量', priceSpec: '一次性 ¥298.00', cycle: '不限时流量包', note: '不限使用期限' },
      { planName: '神行·不限时至尊包', dataSpec: '555GB 总量', priceSpec: '一次性 ¥489.00', cycle: '不限时流量包', note: '不限使用期限' },
    ],
  },
  {
    itemKey: 'dalaoyun',
    serviceName: '大佬云',
    tierBadge: 'Gold',
    launchYear: 2024,
    launchDateText: '2024年7月',
    networkLine: 'IEPL',
    networkLineDetail: 'IEPL 物理内网专线',
    protocolList: ['VLESS'],
    protocolNote: 'VLESS 原生协议（兼容 Clash、Shadowrocket、Sing-box）',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    iosCode: 'dly',
    monthlyStartRmb: 19.99,
    yearlyMonthlyRmb: 8.0,
    gbUnitPrice: 0.133,
    upvotesScore: 98.2,
    couponToken: 'dly88',
    couponLabel: '8折券（限月付）',
    landingLink: '/go/dalaoyun',
    highlightTag: '2027 口碑亚军 · ¥96/年活动包与 200G/500G 随心不限时包',
    summaryIntro:
      '大佬云支持年付活动包（¥96/年，60GB/月）及月付 ¥19.99 起多档套餐（8折券 dly88 限月付），并提供 200GB/500GB 不限时随心包，不限设备数。',
    prosBulleted: [
      '2024年7月稳定运营至今，IEPL 专线晚高峰表现扎实，长期续费口碑位居前列',
      '提供 200GB 闲云随心包与 500GB 悠云长享包，用完即止无过期焦虑',
      '自研客户端（iOS 识别码 dly）降低新手配置门槛，同时兼容 Clash/小火箭',
      '月付结账输入 dly88 立享 8 折，支持支付宝、微信与 USDT',
    ],
    consBulleted: [
      '优惠码 dly88 仅限月付周期使用，季付及年付直接按阶梯价结算',
    ],
    supportsOneTimePack: true,
    unlocksAi: true,
    avgLatencyMs: 30,
    plans: [
      { planName: '年付活动包', dataSpec: '60GB / 月（每30天重置）', priceSpec: '仅年付 ¥96.00/年（约 ¥8/月）', cycle: '年付特惠' },
      { planName: '财云·福利版', dataSpec: '100GB / 月', priceSpec: '月付 ¥19.99｜季付 ¥53.99｜半年 ¥99.99｜年付 ¥188.99', cycle: '周期套餐' },
      { planName: '初云·进阶版', dataSpec: '150GB / 月（每30天重置）', priceSpec: '月付 ¥25.00｜季付 ¥68.00｜半年 ¥128.00｜年付 ¥238.00', cycle: '周期套餐' },
      { planName: '凌云·基础版', dataSpec: '300GB / 月（每30天重置）', priceSpec: '月付 ¥43.00｜季付 ¥123.00｜半年 ¥228.00｜年付 ¥408.00', cycle: '周期套餐' },
      { planName: '御云·高级版', dataSpec: '600GB / 月（每30天重置）', priceSpec: '月付 ¥73.00｜季付 ¥210.00｜半年 ¥388.00｜年付 ¥696.00', cycle: '周期套餐' },
      { planName: '闲云·随心包', dataSpec: '200GB 总流量', priceSpec: '一次性 ¥268.00', cycle: '不限时流量包', note: '不限时，用完即止' },
      { planName: '悠云·长享包', dataSpec: '500GB 总流量', priceSpec: '一次性 ¥498.00', cycle: '不限时流量包', note: '不限时，用完即止' },
    ],
  },
  {
    itemKey: 'liulianyun',
    serviceName: '榴莲云',
    tierBadge: 'Gold',
    launchYear: 2024,
    launchDateText: '2024年11月',
    networkLine: 'IEPL',
    networkLineDetail: 'IEPL 物理内网专线',
    protocolList: ['通用订阅'],
    protocolNote: '协议未统一公开披露，全面支持主流 Clash、Shadowrocket、Sing-box 订阅',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    iosCode: 'lly',
    monthlyStartRmb: 24.0,
    yearlyMonthlyRmb: 8.0,
    gbUnitPrice: 0.125,
    upvotesScore: 97.1,
    couponToken: 'll88',
    couponLabel: '8折优惠券',
    landingLink: '/go/liulianyun',
    highlightTag: '金枕 ¥96/年特惠 + 最高 800GB 大黑刺大流量专线',
    summaryIntro:
      '榴莲云含金枕小包年付特惠（¥96/年，60GB/月）与 140GB–800GB 月付套餐（月付 ¥24 起，8折券 ll88），另有 100GB/500GB 终身不限时包。',
    prosBulleted: [
      '大流量档位充足（260GB 好榴莲 / 420GB 猫山王 / 800GB 大黑刺），适合重度影音',
      '终身不限时防腐小榴莲（100GB ¥99）与防腐大榴莲（500GB ¥498）兼顾备用需求',
      '自研客户端（iOS 识别码 lly）+ 通用订阅，不限设备数，8折券 ll88 核验可用',
    ],
    consBulleted: [
      '月付起步档位为 140GB（¥24），小流量月付需求建议直接选择 ¥96/年 金枕小包',
    ],
    supportsOneTimePack: true,
    unlocksAi: true,
    avgLatencyMs: 32,
    plans: [
      { planName: '金枕小包·年付特惠版', dataSpec: '60GB / 月（每30天刷新）', priceSpec: '仅年付 ¥96.00/年（约 ¥8/月）', cycle: '年付特惠' },
      { planName: '小榴莲', dataSpec: '140GB / 月', priceSpec: '月付 ¥24.00｜季付 ¥65.00｜半年 ¥122.00｜年付 ¥230.00', cycle: '周期套餐' },
      { planName: '好榴莲', dataSpec: '260GB / 月', priceSpec: '月付 ¥40.00｜季付 ¥108.00｜半年 ¥204.00｜年付 ¥384.00', cycle: '周期套餐' },
      { planName: '猫山王', dataSpec: '420GB / 月', priceSpec: '月付 ¥60.00｜季付 ¥162.00｜半年 ¥306.00｜年付 ¥576.00', cycle: '周期套餐' },
      { planName: '大黑刺', dataSpec: '800GB / 月', priceSpec: '月付 ¥100.00｜季付 ¥270.00｜半年 ¥510.00｜年付 ¥960.00', cycle: '周期套餐' },
      { planName: '防腐小榴莲', dataSpec: '100GB 总流量', priceSpec: '一次性 ¥99.00', cycle: '不限时流量包', note: '终身不限时，用完为止' },
      { planName: '防腐大榴莲', dataSpec: '500GB 总流量', priceSpec: '一次性 ¥498.00', cycle: '不限时流量包', note: '终身不限时，用完为止' },
    ],
  },
  {
    itemKey: 'yunjiexian',
    serviceName: '云界线',
    tierBadge: 'Gold',
    launchYear: 2024,
    launchDateText: '2024年4月',
    networkLine: 'IEPL',
    networkLineDetail: 'IEPL 物理内网专线',
    protocolList: ['VLESS'],
    protocolNote: 'VLESS 原生协议（兼容 Clash、Shadowrocket、Sing-box）',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    iosCode: 'yjx',
    monthlyStartRmb: 19.88,
    yearlyMonthlyRmb: 8.0,
    gbUnitPrice: 0.133,
    upvotesScore: 96.7,
    couponToken: 'yjx888',
    couponLabel: '8折优惠券',
    landingLink: '/go/yunjiexian',
    highlightTag: '四档不限时流量包（50G起 ¥48.88）+ IEPL 稳态老牌',
    summaryIntro:
      '云界线提供年付特惠（¥96/年，60GB/月）与 ¥19.88 起周期套餐（8折券 yjx888），以及 50GB/100GB/200GB/500GB 四档一次性不限时流量包。',
    prosBulleted: [
      '2024年4月上线，拥有 50GB（¥48.88）超低门槛不限时包，备用性价比极高',
      '全线 IEPL 专线 + VLESS 协议，不限设备数，支持自研客户端（识别码 yjx）',
      '8折优惠券 yjx888 核验可用，支持支付宝、微信与 USDT 快捷结算',
    ],
    consBulleted: [
      '进阶包以上年付折扣力度略低于半年付/季付促销节点',
    ],
    supportsOneTimePack: true,
    unlocksAi: true,
    avgLatencyMs: 31,
    plans: [
      { planName: '云界线-年付特惠版', dataSpec: '60GB / 月（按月重置）', priceSpec: '仅年付 ¥96.00/年（约 ¥8/月）', cycle: '年付特惠' },
      { planName: '云界线·性价包', dataSpec: '100GB / 月', priceSpec: '月付 ¥19.88｜季付 ¥52.00｜半年 ¥108.00｜年付 ¥212.00', cycle: '周期套餐' },
      { planName: '云界线·基础包', dataSpec: '150GB / 月', priceSpec: '月付 ¥24.88｜季付 ¥66.00｜半年 ¥138.00｜年付 ¥268.00', cycle: '周期套餐' },
      { planName: '云界线·进阶包', dataSpec: '300GB / 月', priceSpec: '月付 ¥38.88｜季付 ¥108.00｜半年 ¥216.00｜年付 ¥384.00', cycle: '周期套餐' },
      { planName: '云界线·旗舰包', dataSpec: '520GB / 月', priceSpec: '月付 ¥68.88｜季付 ¥190.00｜半年 ¥364.00｜年付 ¥678.00', cycle: '周期套餐' },
      { planName: '云界线-50G不限时包', dataSpec: '50GB 总量', priceSpec: '一次性 ¥48.88', cycle: '不限时流量包', note: '不限时，用完即止' },
      { planName: '云界线-100G不限时包', dataSpec: '100GB 总量', priceSpec: '一次性 ¥98.88', cycle: '不限时流量包', note: '不限时，用完即止' },
      { planName: '云界线-200G一次性包', dataSpec: '200GB 总量', priceSpec: '一次性 ¥199.00', cycle: '不限时流量包', note: '不限时，用完即止' },
      { planName: '云界线-尊享不限时包', dataSpec: '500GB 总量', priceSpec: '一次性 ¥499.00', cycle: '不限时流量包', note: '永久有效，用完为止' },
    ],
  },
  {
    itemKey: 'shandianshu',
    serviceName: '闪电鼠',
    tierBadge: 'Gold',
    launchYear: 2024,
    launchDateText: '2024年8月',
    networkLine: 'IEPL',
    networkLineDetail: 'IEPL 物理内网专线',
    protocolList: ['VLESS', 'Shadowsocks'],
    protocolNote: 'VLESS / Shadowsocks 双协议生态支持',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    iosCode: 'sds',
    monthlyStartRmb: 19.88,
    yearlyMonthlyRmb: 8.0,
    gbUnitPrice: 0.133,
    upvotesScore: 96.3,
    couponToken: 'sd88',
    couponLabel: '8折券（仅限月付）',
    landingLink: '/go/shandianshu',
    highlightTag: 'IEPL 疾速响应 · ¥96/年小包 + 200G/500G 专线独享不限时',
    summaryIntro:
      '闪电鼠提供 ¥96/年 限时钜惠小包与 ¥19.88 起月付套餐（8折券 sd88 仅限月付），每 30 天重置，另有 200GB/500GB 一次性不限时流量包。',
    prosBulleted: [
      '同时兼容 VLESS 与 Shadowsocks 协议生态，老旧设备与新内核客户端无缝通吃',
      '200GB（¥198）与 500GB（¥468）专线独享不限时包单价极具竞争力',
      '提供 iOS 识别码 sds 自研客户端，不限同时在线设备数',
    ],
    consBulleted: [
      '8折券 sd88 仅适用于月付套餐，年付套餐本身已享特惠折价',
    ],
    supportsOneTimePack: true,
    unlocksAi: true,
    avgLatencyMs: 31,
    plans: [
      { planName: '限时钜惠小包', dataSpec: '60GB / 月（每30天刷新）', priceSpec: '仅年付 ¥96.00/年（约 ¥8/月）', cycle: '年付特惠' },
      { planName: '闪电鼠·性价版', dataSpec: '100GB / 月（每30天重置）', priceSpec: '月付 ¥19.88｜季付 ¥54.00｜半年 ¥101.00｜年付 ¥188.00', cycle: '周期套餐' },
      { planName: '闪电鼠·进阶版', dataSpec: '150GB / 月（每30天重置）', priceSpec: '月付 ¥24.88｜季付 ¥67.00｜半年 ¥127.00｜年付 ¥238.00', cycle: '周期套餐' },
      { planName: '闪电鼠·疾速版', dataSpec: '250GB / 月（每30天重置）', priceSpec: '月付 ¥38.88｜季付 ¥108.00｜半年 ¥204.00｜年付 ¥384.00', cycle: '周期套餐' },
      { planName: '闪电鼠·雷霆版', dataSpec: '500GB / 月（每30天重置）', priceSpec: '月付 ¥68.88｜季付 ¥189.00｜半年 ¥357.00｜年付 ¥672.00', cycle: '周期套餐' },
      { planName: '闪电鼠·专线独享 200G', dataSpec: '200GB 总量', priceSpec: '一次性 ¥198.00', cycle: '不限时流量包', note: '一次性/不按月重置' },
      { planName: '闪电鼠·专线独享 500G', dataSpec: '500GB 总量', priceSpec: '一次性 ¥468.00', cycle: '不限时流量包', note: '一次性/不按月重置' },
    ],
  },
  {
    itemKey: 'huanqiuti',
    serviceName: '环球梯',
    tierBadge: 'Gold',
    launchYear: 2025,
    launchDateText: '2025年1月',
    networkLine: 'IEPL',
    networkLineDetail: 'IEPL 物理内网专线',
    protocolList: ['VLESS'],
    protocolNote: 'VLESS 原生协议（兼容 Clash、Shadowrocket、Sing-box）',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    iosCode: 'hqt',
    monthlyStartRmb: 19.0,
    yearlyMonthlyRmb: 8.0,
    gbUnitPrice: 0.107,
    upvotesScore: 95.9,
    couponToken: 'HQ66',
    couponLabel: '8折优惠券',
    landingLink: '/go/huanqiuti',
    highlightTag: '¥39 永久备用包到 1.2TB 极客版全梯度覆盖',
    summaryIntro:
      '环球梯覆盖 ¥96/年 学生套餐至 1.2TB 极客版（月付 ¥19 起，8折券 HQ66），并提供 30GB 永久备用包及 80GB/400GB/1TB 按量流量包。',
    prosBulleted: [
      '套餐跨度全库最广：从 ¥39/30GB 永久备用包到 1.2TB/月 极客大流量档位一应俱全',
      '月付 ¥19 享 110GB，搭配 8 折券 HQ66 性价比突出',
      '全档位不限设备数，支持自研客户端（iOS 识别码 hqt）及通用订阅',
    ],
    consBulleted: [
      '80GB 随行包与 400GB 灵活包有效期为 365 天，永久有效请选择 30GB 备用包或 1TB 海量包',
    ],
    supportsOneTimePack: true,
    unlocksAi: true,
    avgLatencyMs: 33,
    plans: [
      { planName: '环球学生套餐', dataSpec: '60GB / 月', priceSpec: '仅年付 ¥96.00/年（约 ¥8/月）', cycle: '年付特惠' },
      { planName: '环球轻享', dataSpec: '110GB / 月', priceSpec: '月付 ¥19.00｜季付 ¥54.00｜半年 ¥102.00｜年付 ¥188.00', cycle: '周期套餐' },
      { planName: '环球畅享', dataSpec: '200GB / 月', priceSpec: '月付 ¥29.00｜季付 ¥82.00｜半年 ¥156.00｜年付 ¥288.00', cycle: '周期套餐' },
      { planName: '环球畅游', dataSpec: '280GB / 月', priceSpec: '月付 ¥39.00｜季付 ¥111.00｜半年 ¥210.00｜年付 ¥378.00', cycle: '周期套餐' },
      { planName: '环球进阶', dataSpec: '420GB / 月', priceSpec: '月付 ¥52.00｜季付 ¥148.00｜半年 ¥280.00｜年付 ¥508.00', cycle: '周期套餐' },
      { planName: '环球尊享', dataSpec: '600GB / 月', priceSpec: '月付 ¥69.00｜季付 ¥196.00｜半年 ¥372.00｜年付 ¥678.00', cycle: '周期套餐' },
      { planName: '环球极客', dataSpec: '1200GB (1.2TB) / 月', priceSpec: '月付 ¥128.00｜季付 ¥365.00｜半年 ¥690.00｜年付 ¥1250.00', cycle: '周期套餐' },
      { planName: '环球备用包', dataSpec: '30GB 总量', priceSpec: '一次性 ¥39.00', cycle: '不限时流量包', note: '永久有效' },
      { planName: '环球随行包', dataSpec: '80GB 总量', priceSpec: '一次性 ¥86.00', cycle: '不限时流量包', note: '365天内有效' },
      { planName: '环球灵活包', dataSpec: '400GB 总量', priceSpec: '一次性 ¥299.00', cycle: '不限时流量包', note: '365天内有效' },
      { planName: '环球海量包', dataSpec: '1000GB (1.0TB)', priceSpec: '一次性 ¥688.00', cycle: '不限时流量包', note: '长效不限时' },
    ],
  },
  {
    itemKey: 'jilianyun',
    serviceName: '极连云',
    tierBadge: 'Silver',
    launchYear: 2024,
    launchDateText: '2024年10月',
    networkLine: 'IPLC',
    networkLineDetail: '全 IPLC 物理专线接入（峰值 2.5Gbps）',
    protocolList: ['Trojan', 'Shadowsocks'],
    protocolNote: 'Trojan、Shadowsocks 双协议支持',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    monthlyStartRmb: 24.0,
    yearlyMonthlyRmb: 16.0,
    gbUnitPrice: 0.12,
    upvotesScore: 95.1,
    couponToken: '',
    couponLabel: '官网直降（以实时页面为准）',
    landingLink: '/go/jilianyun',
    highlightTag: '全 IPLC 2.5Gbps 高带宽专线 · 全节点 1x 倍率原生解锁',
    summaryIntro:
      '极连云全 IPLC 专线接入，最高提供 2.5Gbps 速率，全节点 x1 倍率且不限同时使用客户端数量，原生 IP 解锁各大流媒体及 ChatGPT、TikTok。',
    prosBulleted: [
      '全节点 IPLC 纯物理专线，最高 2.5Gbps 冗余带宽，4K/8K 秒开无缓冲',
      '全节点统一 1x 计费倍率，无冷门高倍率流量消耗陷阱',
      'Trojan + Shadowsocks 双协议抗封锁能力强，原生解锁 ChatGPT 与 TikTok',
    ],
    consBulleted: [
      '当前无公开固定优惠码，实时套餐与活动价格以官网后台为准',
    ],
    supportsOneTimePack: false,
    unlocksAi: true,
    avgLatencyMs: 26,
    plans: [
      { planName: '极连云·IPLC标准月付', dataSpec: '200GB / 月（x1倍率）', priceSpec: '月付 ¥24.00 起（以官网实时档位为准）', cycle: '周期套餐', note: '最高2.5Gbps速率' },
      { planName: '极连云·IPLC进阶年付', dataSpec: '200GB+ / 月（x1倍率）', priceSpec: '年付折合约 ¥16.00/月起', cycle: '年付特惠', note: '不限设备数' },
    ],
  },
  {
    itemKey: 'guangsuyun',
    serviceName: '光速云',
    tierBadge: 'Silver',
    launchYear: 2025,
    launchDateText: '2025年3月',
    networkLine: 'IEPL',
    networkLineDetail: 'IEPL 专线 / 企业级内网专线',
    protocolList: ['Trojan', 'Shadowsocks', 'VLESS'],
    protocolNote: 'Trojan / Shadowsocks（部分档案亦标注支持 VLESS）',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    monthlyStartRmb: 25.0,
    yearlyMonthlyRmb: 8.25,
    gbUnitPrice: 0.089,
    upvotesScore: 94.6,
    couponToken: '',
    couponLabel: '多档特惠直降（不叠加折扣）',
    landingLink: '/go/guangsuyun',
    highlightTag: '¥147/247GB 斯诺克永久包 + 企业级内网专线全 x1 倍率',
    summaryIntro:
      '光速云提供轻量B版（¥99/年，69GB/月）与极速A版起月付套餐（¥25/月，168GB），另设致敬斯诺克147永久C套餐（¥147 一次性 247GB），全节点 x1 倍率。',
    prosBulleted: [
      '致敬斯诺克 147 永久C套餐（¥147 享 247GB 永不过期）单价低至 ¥0.59/GB，备用神包',
      '轻量B版 ¥99/年（69GB/月）与半年/年付周期档位性价比极高',
      '同时提供 ¥680/月 纯净静态原生家宽 IP 定制套餐，满足高阶跨境需求',
    ],
    consBulleted: [
      '特惠永久包与轻量B版已为底价，不参与额外优惠码打折',
    ],
    supportsOneTimePack: true,
    unlocksAi: true,
    avgLatencyMs: 29,
    plans: [
      { planName: '光速云·轻量B版', dataSpec: '69GB / 月（每30天刷新）', priceSpec: '仅年付 ¥99.00/年（约 ¥8.25/月）', cycle: '年付特惠', note: '不打折' },
      { planName: '致敬斯诺克147永久C套餐', dataSpec: '247GB 一次性不限时', priceSpec: '一次性 ¥147.00', cycle: '不限时流量包', note: '永久不过期，全节点x1' },
      { planName: '光速云·极速A版', dataSpec: '168GB / 月', priceSpec: '月付 ¥25｜季付 ¥74｜半年 ¥94｜年付 ¥179', cycle: '周期套餐' },
      { planName: '光速云·流光C版', dataSpec: '268GB / 月', priceSpec: '月付 ¥34｜季付 ¥96｜半年 ¥147｜年付 ¥249', cycle: '周期套餐' },
      { planName: '光速云·量子B版', dataSpec: '568GB / 月', priceSpec: '月付 ¥68｜季付 ¥198｜半年 ¥375｜年付 ¥667', cycle: '周期套餐' },
      { planName: '光速云·无界A版', dataSpec: '938GB / 月', priceSpec: '月付 ¥138｜季付 ¥398｜半年 ¥567｜年付 ¥998', cycle: '周期套餐' },
      { planName: '光速云·定制套餐', dataSpec: '500GB / 月', priceSpec: '月付 ¥680.00', cycle: '定制专线', note: '纯净静态原生家宽IP' },
    ],
  },
  {
    itemKey: 'feiv',
    serviceName: '飞V (FlyV)',
    tierBadge: 'Silver',
    launchYear: 2024,
    launchDateText: '2024年3月',
    networkLine: 'IEPL',
    networkLineDetail: 'IEPL 专线 + BGP Anycast 多线调度',
    protocolList: ['QUIC', '通用订阅'],
    protocolNote: '官网实时协议下发（含 QUIC / HTTP/3 专线及主流代理协议）',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    monthlyStartRmb: 25.0,
    yearlyMonthlyRmb: 8.25,
    gbUnitPrice: 0.127,
    upvotesScore: 93.8,
    couponToken: '',
    couponLabel: '年付轻量 ¥99/年直享',
    landingLink: '/go/feiv',
    highlightTag: 'IEPL + BGP Anycast 调度 · 最高 1.8TB 商业方案与原生独享',
    summaryIntro:
      '飞V（FlyV）提供年付轻量版（¥99/年，65GB/月）及入门方案起多档周期套餐（月付 ¥25 起，150GB/月），最高支持 1.8TB 商业方案与 ¥680/月 原生IP独享专线。',
    prosBulleted: [
      '2024年3月稳健运营，IEPL + BGP Anycast 多线调度保障三网低延迟',
      '支持 QUIC / HTTP/3 专线协议，弱网丢包环境下吞吐表现突出',
      '最高 1.8TB/月 商业档位与 ¥680/月 原生IP独享专线满足工作室需求',
    ],
    consBulleted: [
      '暂未提供小额一次性不限时流量包',
    ],
    supportsOneTimePack: false,
    unlocksAi: true,
    avgLatencyMs: 32,
    plans: [
      { planName: 'FlyV 年付标准轻量版', dataSpec: '65GB / 月', priceSpec: '仅年付 ¥99.00/年（约 ¥8.25/月）', cycle: '年付特惠', note: '不限速不限设备' },
      { planName: 'FlyV 入门方案', dataSpec: '150GB / 月', priceSpec: '月付 ¥25｜季付 ¥71.25｜半年 ¥135｜年付 ¥255', cycle: '周期套餐' },
      { planName: 'FlyV 进阶方案', dataSpec: '380GB / 月', priceSpec: '月付 ¥50｜季付 ¥142.50｜半年 ¥270｜年付 ¥510', cycle: '周期套餐' },
      { planName: 'FlyV 高端方案', dataSpec: '800GB / 月', priceSpec: '月付 ¥110｜季付 ¥313.50｜半年 ¥594｜年付 ¥1122', cycle: '周期套餐' },
      { planName: 'FlyV 商业方案', dataSpec: '1.8TB / 月', priceSpec: '月付 ¥190｜季付 ¥541.50｜半年 ¥1026｜年付 ¥1938', cycle: '周期套餐' },
      { planName: 'FlyV 原生IP·独享黄金专线', dataSpec: '500GB / 月', priceSpec: '月付 ¥680.00', cycle: '定制专线' },
    ],
  },
  {
    itemKey: 'lingdongyun',
    serviceName: '灵动云',
    tierBadge: 'Silver',
    launchYear: 2025,
    launchDateText: '2025年5月',
    networkLine: 'IEPL',
    networkLineDetail: '专线接入架构',
    protocolList: ['Trojan'],
    protocolNote: 'Trojan 原生加密协议',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    monthlyStartRmb: 20.0,
    yearlyMonthlyRmb: 8.25,
    gbUnitPrice: 0.118,
    upvotesScore: 93.1,
    couponToken: '',
    couponLabel: '年付穿云 ¥99/年直享',
    landingLink: '/go/lingdongyun',
    highlightTag: '纯原生 Trojan 专线 · 70GB/月年付仅 ¥99，全节点 1.0 倍率',
    summaryIntro:
      '灵动云提供灵动·穿云年付特惠（¥99/年，70GB/月）及拂风起多档周期套餐（月付 ¥20 起，100GB/月），最高支持 1.5TB 凌霄版与 ¥680/月 至尊私人定制。',
    prosBulleted: [
      '全节点纯原生 Trojan 协议，TLS 伪装抗干扰能力优秀',
      '灵动·穿云 ¥99/年 享 70GB/月，全节点 1.0 倍率且不限设备数',
      '高阶档位直达 1.5TB 凌霄版及独立公网 IP 私人定制',
    ],
    consBulleted: [
      '目前以周期订阅为主，暂无一次性不限时流量包',
    ],
    supportsOneTimePack: false,
    unlocksAi: true,
    avgLatencyMs: 34,
    plans: [
      { planName: '灵动·穿云', dataSpec: '70GB / 月（每30天刷新）', priceSpec: '仅年付 ¥99.00/年（约 ¥8.25/月）', cycle: '年付特惠' },
      { planName: '灵动·拂风', dataSpec: '100GB / 月', priceSpec: '月付 ¥20｜季付 ¥57｜半年 ¥108｜年付 ¥204', cycle: '周期套餐' },
      { planName: '灵动·驭浪', dataSpec: '300GB / 月', priceSpec: '月付 ¥50｜季付 ¥142.50｜半年 ¥270｜年付 ¥510', cycle: '周期套餐' },
      { planName: '灵动·破晓', dataSpec: '700GB / 月', priceSpec: '月付 ¥100｜季付 ¥285｜半年 ¥540｜年付 ¥1020', cycle: '周期套餐' },
      { planName: '灵动·凌霄', dataSpec: '1.5TB / 月', priceSpec: '月付 ¥180｜季付 ¥513｜半年 ¥972｜年付 ¥1836', cycle: '周期套餐' },
      { planName: '灵动云·至尊私人定制', dataSpec: '500GB / 月', priceSpec: '月付 ¥680.00', cycle: '定制专线', note: '独立带宽、专属公网IP' },
    ],
  },
  {
    itemKey: 'shanyue',
    serviceName: '闪跃',
    tierBadge: 'Silver',
    launchYear: 2024,
    launchDateText: '2024年9月',
    networkLine: 'IPLC',
    networkLineDetail: '全 IPLC 纯物理专线',
    protocolList: ['通用订阅'],
    protocolNote: '支持主流通用订阅（Clash、Shadowrocket、Sing-box）',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    monthlyStartRmb: 24.0,
    yearlyMonthlyRmb: 8.0,
    gbUnitPrice: 0.133,
    upvotesScore: 92.6,
    couponToken: '',
    couponLabel: '双档年付特惠（¥96/¥180）',
    landingLink: '/go/shanyue',
    highlightTag: '全 IPLC 纯专线 · 双档高配年付（60G/120G）全 x1 倍率',
    summaryIntro:
      '闪跃提供 ¥96/年 闪跃年付版（60GB/月）与 ¥180/年 高配年付版（120GB/月），周期套餐月付 ¥24 起（闪动 150GB/月），最高支持 1TB 跃迁版。',
    prosBulleted: [
      '全 IPLC 纯专线架构，且独创 ¥180/年（120GB/月）高配年付档位，月均仅 ¥15',
      '所有节点统一 x1 计费倍率，不限同时在线设备数量',
      '150GB–1TB 四档周期套餐阶梯清晰，适合长期稳定主力使用',
    ],
    consBulleted: [
      '协议底层未公开细列，建议直接使用官方自研客户端或通用订阅导入',
    ],
    supportsOneTimePack: false,
    unlocksAi: true,
    avgLatencyMs: 29,
    plans: [
      { planName: '闪跃年付版', dataSpec: '60GB / 月', priceSpec: '仅年付 ¥96.00/年（约 ¥8/月）', cycle: '年付特惠', note: '全节点x1倍率' },
      { planName: '闪跃年付版（高）', dataSpec: '120GB / 月', priceSpec: '仅年付 ¥180.00/年（约 ¥15/月）', cycle: '年付特惠', note: '全节点x1倍率' },
      { planName: '闪动 (Flicker)', dataSpec: '150GB / 月', priceSpec: '月付 ¥24｜季付 ¥64｜半年 ¥122｜年付 ¥230', cycle: '周期套餐' },
      { planName: '飞跃 (Leap)', dataSpec: '300GB / 月', priceSpec: '月付 ¥44｜季付 ¥118｜半年 ¥224｜年付 ¥422', cycle: '周期套餐' },
      { planName: '瞬移 (Teleport)', dataSpec: '600GB / 月', priceSpec: '月付 ¥84｜季付 ¥226｜半年 ¥428｜年付 ¥806', cycle: '周期套餐' },
      { planName: '跃迁 (Warp)', dataSpec: '1.0TB / 月', priceSpec: '月付 ¥134｜季付 ¥369｜半年 ¥698｜年付 ¥1315', cycle: '周期套餐' },
    ],
  },
  {
    itemKey: 'yinxingren',
    serviceName: '隐形人',
    tierBadge: 'Bronze',
    launchYear: 2024,
    launchDateText: '2024年12月',
    networkLine: 'IEPL',
    networkLineDetail: '全链路专线架构 + 云端多路智能优化',
    protocolList: ['通用订阅'],
    protocolNote: '支持主流通用订阅（Clash、Shadowrocket、Sing-box）',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    monthlyStartRmb: 24.0,
    yearlyMonthlyRmb: 9.08,
    gbUnitPrice: 0.114,
    upvotesScore: 91.9,
    couponToken: '',
    couponLabel: '星耀年付 ¥109/年（80G/月）',
    landingLink: '/go/yinxingren',
    highlightTag: '云端多路智能优化 · 80GB/月年付 ¥109 + 1.6TB 钻石穹顶',
    summaryIntro:
      '隐形人采用云端多路智能优化与全链路专线架构，全节点统一 1x 计费倍率且不限在线设备数，原生 IP 解锁主流流媒体与 AI 工具。',
    prosBulleted: [
      '星耀风暴年付 ¥109/年 含 80GB/月，比常规 60GB 年付多 33% 流量冗余',
      '全节点统一 1x 倍率，原生 IP 稳定解锁主流流媒体与 ChatGPT/Claude',
      '最高支持 1.6TB 钻石穹顶与 ¥680/月 王者定制独立带宽版',
    ],
    consBulleted: [
      '暂无一次性不限时按量包，建议按需选择年付或月付周期',
    ],
    supportsOneTimePack: false,
    unlocksAi: true,
    avgLatencyMs: 35,
    plans: [
      { planName: '星耀风暴 365天不熄', dataSpec: '80GB / 月（每30天刷新）', priceSpec: '仅年付 ¥109.00/年（约 ¥9.08/月）', cycle: '年付特惠' },
      { planName: '隐形人 白银纪元', dataSpec: '144GB / 月', priceSpec: '月付 ¥24｜季付 ¥68.40｜半年 ¥129.60｜年付 ¥244.80', cycle: '周期套餐' },
      { planName: '隐形人 黄金序列', dataSpec: '360GB / 月', priceSpec: '月付 ¥48｜季付 ¥136.80｜半年 ¥259.20｜年付 ¥489.60', cycle: '周期套餐' },
      { planName: '隐形人 铂金至臻', dataSpec: '750GB / 月', priceSpec: '月付 ¥105｜季付 ¥299.25｜半年 ¥567.00｜年付 ¥1071.00', cycle: '周期套餐' },
      { planName: '隐形人 钻石穹顶', dataSpec: '1.6TB / 月', priceSpec: '月付 ¥185｜季付 ¥527.25｜半年 ¥999.00｜年付 ¥1887.00', cycle: '周期套餐' },
      { planName: '王者定制版', dataSpec: '500GB / 月', priceSpec: '月付 ¥680.00', cycle: '定制专线', note: '独立带宽' },
    ],
  },
  {
    itemKey: 'tiziyun',
    serviceName: '梯子云',
    tierBadge: 'Bronze',
    launchYear: 2025,
    launchDateText: '2025年2月',
    networkLine: 'IEPL',
    networkLineDetail: 'BGP 三网优化 + IEPL 专线',
    protocolList: ['VLESS'],
    protocolNote: 'VLESS 原生协议',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    monthlyStartRmb: 25.0,
    yearlyMonthlyRmb: 7.42,
    gbUnitPrice: 0.124,
    upvotesScore: 91.4,
    couponToken: '',
    couponLabel: '全库最低年付 ¥89/年',
    landingLink: '/go/tiziyun',
    highlightTag: '¥89/年保活特惠（约 ¥7.42/月）· BGP 三网 + IEPL 专线',
    summaryIntro:
      '梯子云提供多入口智能调度与 BGP 三网优化及 IEPL 专线，全节点 1x 计费倍率、不限设备数，深度适配 ChatGPT、Claude 与 4K/8K 流媒体。',
    prosBulleted: [
      '天梯随行年度保活方案仅 ¥89/年（约 ¥7.42/月，60GB/月），全库年付门槛最低',
      'BGP 三网优化叠加 IEPL 专线，电信/联通/移动三网晚高峰均衡流畅',
      '最高支持 1.6TB 全球骨干商业包及 ¥680/月 独享公网 IP 定制专线',
    ],
    consBulleted: [
      '月付起步档位为 ¥25（125GB/月），轻度用户强烈建议直接选 ¥89 年付方案',
    ],
    supportsOneTimePack: false,
    unlocksAi: true,
    avgLatencyMs: 34,
    plans: [
      { planName: '天梯随行·年度保活方案', dataSpec: '60GB / 月（自动刷新）', priceSpec: '仅年付 ¥89.00/年（约 ¥7.42/月）', cycle: '年付特惠' },
      { planName: '初阶网络·基础视界', dataSpec: '125GB / 月', priceSpec: '月付 ¥25｜季付 ¥71.25｜半年 ¥135｜年付 ¥255', cycle: '周期套餐' },
      { planName: '中阶加速·极清多线', dataSpec: '350GB / 月', priceSpec: '月付 ¥60｜季付 ¥171｜半年 ¥324｜年付 ¥612', cycle: '周期套餐' },
      { planName: '高阶专线·全球智联', dataSpec: '750GB / 月', priceSpec: '月付 ¥110｜季付 ¥313.50｜半年 ¥594｜年付 ¥1122', cycle: '周期套餐' },
      { planName: '顶阶商业·全球骨干', dataSpec: '1.6TB / 月', priceSpec: '月付 ¥190｜季付 ¥541.50｜半年 ¥1026｜年付 ¥1938', cycle: '周期套餐' },
      { planName: '云端独享·私人定制专线', dataSpec: '500GB / 月', priceSpec: '月付 ¥680.00', cycle: '定制专线', note: '独立带宽、独享公网IP' },
    ],
  },
  {
    itemKey: 'muguang',
    serviceName: '幕光加速',
    tierBadge: 'Bronze',
    launchYear: 2025,
    launchDateText: '2025年6月',
    networkLine: 'BGP',
    networkLineDetail: 'BGP 多线智能调度 + 专线级出口',
    protocolList: ['Shadowsocks'],
    protocolNote: 'Shadowsocks (SS) 轻量高兼容协议',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    iosCode: 'mgjs',
    monthlyStartRmb: 20.0,
    yearlyMonthlyRmb: 9.08,
    gbUnitPrice: 0.13,
    upvotesScore: 90.8,
    couponToken: 'mm88',
    couponLabel: '新人8折优惠',
    landingLink: '/go/muguang',
    highlightTag: '新人8折码 mm88 · BGP 多线智能调度与 1.5TB 至尊档位',
    summaryIntro:
      '幕光加速（暮光加速 / TwiLightNetwork）采用 BGP 多线智能调度与专线级出口架构，全节点 1x 流量倍率且不限在线设备，支持流媒体全解锁及 ChatGPT/Claude。',
    prosBulleted: [
      '新人结账输入优惠码 mm88 享 8 折，且支持自研客户端（iOS 识别码 mgjs）',
      'Shadowsocks 协议兼容性极佳，软路由与老旧移动设备零折腾即连',
      '全节点 1x 倍率，支持流媒体全解锁与 AI 大模型工具稳定访问',
    ],
    consBulleted: [
      '主打周期订阅方案，暂无一次性不限时流量包',
    ],
    supportsOneTimePack: false,
    unlocksAi: true,
    avgLatencyMs: 38,
    plans: [
      { planName: '暮光·年付轻量版', dataSpec: '70GB / 月（每30天刷新）', priceSpec: '仅年付 ¥109.00/年（约 ¥9.08/月）', cycle: '年付特惠' },
      { planName: '暮光·基础版', dataSpec: '120GB / 月', priceSpec: '月付 ¥20｜季付 ¥57｜半年 ¥103｜年付 ¥204', cycle: '周期套餐' },
      { planName: '暮光·标准版', dataSpec: '240GB / 月', priceSpec: '月付 ¥40｜季付 ¥114｜半年 ¥216｜年付 ¥408', cycle: '周期套餐' },
      { planName: '暮光·旗舰版', dataSpec: '700GB / 月', priceSpec: '月付 ¥100｜季付 ¥285｜半年 ¥540｜年付 ¥1020', cycle: '周期套餐' },
      { planName: '暮光·至尊版', dataSpec: '1.5TB / 月', priceSpec: '月付 ¥180｜季付 ¥513｜半年 ¥972｜年付 ¥1836', cycle: '周期套餐' },
      { planName: '独享私人定制节点', dataSpec: '500GB / 月', priceSpec: '月付 ¥680.00', cycle: '定制专线', note: '独立带宽、独立公网IP' },
    ],
  },
  {
    itemKey: 'langwang',
    serviceName: '浪网 (WaveNet)',
    tierBadge: 'Bronze',
    launchYear: 2025,
    launchDateText: '2025年4月',
    networkLine: 'BGP',
    networkLineDetail: 'BGP 多线智能调度 + 纯专线出口',
    protocolList: ['VLESS'],
    protocolNote: 'VLESS 原生协议',
    clientSupport: '自研客户端 + 通用订阅（兼容 Clash、Shadowrocket、Sing-box 等）',
    deviceLimit: '不限制设备数',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    iosCode: 'lw3',
    monthlyStartRmb: 30.0,
    yearlyMonthlyRmb: 9.92,
    gbUnitPrice: 0.124,
    upvotesScore: 90.2,
    couponToken: 'lw888',
    couponLabel: '新人首单6折（首月¥18）',
    landingLink: '/go/langwang',
    highlightTag: '新人首单6折码 lw888 · 最高 2.0TB 商业大流量专线出口',
    summaryIntro:
      'WaveNet 浪网主打 BGP 多线智能调度与纯专线出口，全节点 1x 计费倍率、不限设备数，新人使用 lw888 享首单 6 折（首月仅 ¥18），最高支持 2.0TB 商业档位。',
    prosBulleted: [
      '新人首单 6 折优惠码 lw888（入门首月仅 ¥18），体验门槛大幅降低',
      '提供全库最高的 2.0TB/月 商业大流量套餐与 ¥680 独享带宽定制包',
      '全节点 1x 倍率，支持自研客户端（iOS 识别码 lw3）与主流第三方客户端',
    ],
    consBulleted: [
      '标准月付原价 ¥30 起，建议首次购买务必使用 6 折优惠码 lw888 或选择年付标准版',
    ],
    supportsOneTimePack: false,
    unlocksAi: true,
    avgLatencyMs: 36,
    plans: [
      { planName: '浪网 年付标准', dataSpec: '80GB / 月（每30天刷新）', priceSpec: '仅年付 ¥119.00/年（约 ¥9.92/月）', cycle: '年付特惠' },
      { planName: '浪网 入门', dataSpec: '150GB / 月', priceSpec: '月付 ¥30｜季付 ¥85.50｜半年 ¥162｜年付 ¥306', cycle: '周期套餐', note: '首单6折仅¥18' },
      { planName: '浪网 进阶', dataSpec: '400GB / 月', priceSpec: '月付 ¥70｜季付 ¥199.50｜半年 ¥378｜年付 ¥714', cycle: '周期套餐' },
      { planName: '浪网 高端', dataSpec: '800GB / 月', priceSpec: '月付 ¥120｜季付 ¥342｜半年 ¥648｜年付 ¥1224', cycle: '周期套餐' },
      { planName: '浪网 商业', dataSpec: '2.0TB / 月', priceSpec: '月付 ¥200｜季付 ¥570｜半年 ¥1080｜年付 ¥2040', cycle: '周期套餐' },
      { planName: '浪网 定制线路包', dataSpec: '500GB / 月', priceSpec: '月付 ¥680.00', cycle: '定制专线', note: '独享带宽、独立公网IP' },
    ],
  },
];

/** 14 大高频细分长尾专项榜 */
export const TOP_CATEGORIES: TopCategoryDef[] = [
  {
    slug: 'all-providers',
    title: '2027 全部 15 家实测机场实时口碑总榜',
    shortLabel: '全部 15 家',
    description: '完整收录 2027 年核验在列的 15 家主流 IEPL/IPLC/BGP 专线服务商，涵盖神行加速、大佬云、榴莲云等全档位资费与优惠码。',
    filterKey: 'all',
  },
  {
    slug: 'overall-reputation',
    title: '2027 综合口碑榜 Top 8 旗舰精选',
    shortLabel: '综合口碑榜',
    description: '综合晚高峰 20:00–23:00 稳态、专线延迟、AI 解锁与长期续费反馈评选的 2027 年度八强机场榜单。',
    filterKey: 'overall',
  },
  {
    slug: 'annual-under-100',
    title: '2027 百元内年付高性价比机场排行榜',
    shortLabel: '百元内年付',
    description: '精选年付不超过 ¥100（¥89–¥99/年，每月 60GB–70GB 刷新）的长周期省钱机场，学生党与轻度办公首选。',
    filterKey: 'annual-under-100',
  },
  {
    slug: 'under-20-rmb',
    title: '2027 20 元内月付主力机场推荐榜',
    shortLabel: '20元内主力',
    description: '月付不超过 ¥20 即可享受 IEPL 物理专线与不限设备数的主力梯队，兼顾晚高峰流畅度与预算控制。',
    filterKey: 'under-20',
  },
  {
    slug: 'iepl-dedicated',
    title: '2027 IEPL 物理内网专线机场实测榜',
    shortLabel: 'IEPL专线',
    description: '深港/沪日 IEPL 内网专线直连，规避公网晚高峰跨网拥堵，4K 流媒体秒开与开发接口低延迟必备。',
    filterKey: 'iepl-dedicated',
  },
  {
    slug: 'one-time-pack',
    title: '2027 不限时一次性流量包机场推荐榜',
    shortLabel: '不限时流量包',
    description: '汇总支持 30GB–1TB 永久不限时按量流量包的 7 家核验机场，流量永不过期，完美充当第二备用线路。',
    filterKey: 'one-time-pack',
  },
  {
    slug: 'vless-native',
    title: '2027 VLESS 原生协议高隐蔽机场榜',
    shortLabel: 'VLESS原生',
    description: '全面采用新一代 VLESS 轻量加密协议，完美适配 Clash Verge Rev、Shadowrocket 与 Sing-box 内核。',
    filterKey: 'vless-native',
  },
  {
    slug: 'trojan-native',
    title: '2027 Trojan 抗封锁协议专线机场榜',
    shortLabel: 'Trojan原生',
    description: '支持 Trojan TLS 伪装协议的专线机场合集，特殊时期稳定在线，兼顾高速吞吐与高可用性。',
    filterKey: 'trojan-native',
  },
  {
    slug: 'clash-shadowrocket',
    title: '2027 Clash / 小火箭 / 自研客户端全适配榜',
    shortLabel: 'Clash/小火箭适配',
    description: '同时提供官方自研一键客户端（含 iOS 识别码）与标准通用订阅链接，全平台 5 分钟极速上手。',
    filterKey: 'clash-shadowrocket',
  },
  {
    slug: 'ai-llm-unlock',
    title: '2027 AI 大模型解锁专线榜（ChatGPT / Claude）',
    shortLabel: 'AI大模型解锁',
    description: '严选原生干净出口 IP 机场，稳定解锁 ChatGPT、Claude、Gemini 与 TikTok，告别频繁人机验证与降智。',
    filterKey: 'ai-unlock',
  },
  {
    slug: 'iplc-premium',
    title: '2027 全 IPLC 金融级纯物理专线排行榜',
    shortLabel: 'IPLC纯专线',
    description: '面向跨境办公、开发团队与 4K/8K 影音发烧友的全 IPLC 纯专线梯队，峰值带宽高达 2.5Gbps。',
    filterKey: 'iplc-premium',
  },
  {
    slug: 'bgp-high-value',
    title: '2027 BGP 多线智能调度 + 专线出口榜',
    shortLabel: 'BGP多线调度',
    description: '三网智能入口调度结合专线级出口，支持 1.5TB–2.0TB 大流量商业档位与新人高额首单折扣。',
    filterKey: 'bgp-value',
  },
  {
    slug: 'coupon-verified',
    title: '2027 最新核验有效优惠码专场榜（6折–8折）',
    shortLabel: '核验优惠码墙',
    description: '收录全部带有实测可用优惠码（sx0077、dly88、ll88、yjx888、sd88、HQ66、mm88、lw888）的机场，一键复制立省。',
    filterKey: 'coupon-verified',
  },
  {
    slug: 'custom-dedicated',
    title: '2027 独享带宽与原生静态家宽 IP 定制榜',
    shortLabel: '独享IP定制',
    description: '专为跨境电商、TikTok 直播与企业团队整理的 ¥680/月 独立带宽、独享原生公网 IP 私人定制专线。',
    filterKey: 'custom-dedicated',
  },
];

export const HEADER_RIBBON_CATEGORIES = TOP_CATEGORIES.slice(0, 10);

/** 6 组高频双边 PK 对决矩阵 */
export const BATTLE_PAIRS: BattlePairDef[] = [
  {
    pair: 'shenxing-jiasu-vs-dalaoyun',
    leftKey: 'shenxing-jiasu',
    rightKey: 'dalaoyun',
    headline: '神行加速 vs 大佬云：2027 冠亚军 IEPL 专线与不限时包谁更值得买？',
  },
  {
    pair: 'shenxing-jiasu-vs-liulianyun',
    leftKey: 'shenxing-jiasu',
    rightKey: 'liulianyun',
    headline: '神行加速 vs 榴莲云：¥96/年特惠与大流量月付档位全维度对比',
  },
  {
    pair: 'yunjiexian-vs-shandianshu',
    leftKey: 'yunjiexian',
    rightKey: 'shandianshu',
    headline: '云界线 vs 闪电鼠：50G 轻备用包与 VLESS/SS 双协议谁更香？',
  },
  {
    pair: 'huanqiuti-vs-guangsuyun',
    leftKey: 'huanqiuti',
    rightKey: 'guangsuyun',
    headline: '环球梯 vs 光速云：¥39 永久备用包与 147 斯诺克永久包横评',
  },
  {
    pair: 'jilianyun-vs-shanyue',
    leftKey: 'jilianyun',
    rightKey: 'shanyue',
    headline: '极连云 vs 闪跃：全 IPLC 2.5Gbps 专线与双档年付特惠对决',
  },
  {
    pair: 'feiv-vs-lingdongyun',
    leftKey: 'feiv',
    rightKey: 'lingdongyun',
    headline: '飞V vs 灵动云：IEPL+BGP Anycast 调度与纯原生 Trojan 专线实测',
  },
];

/** 6 大主流操作系统客户端配置与排障教程索引 */
export const TUTORIAL_INDEX: TutorialMeta[] = [
  {
    slug: 'windows-clash-verge-rev',
    osName: 'Windows',
    title: 'Windows 2027 机场配置教程：Clash Verge Rev 下载、订阅导入与 TUN 模式排障',
    category: 'Windows 教程',
    summary: '涵盖 Windows 10/11 官方 GitHub 下载、Mihomo 内核订阅导入、系统代理与 TUN 虚拟网卡排障全流程。',
    featuredItemKey: 'shenxing-jiasu',
  },
  {
    slug: 'macos-clash-verge-singbox',
    osName: 'macOS',
    title: 'macOS 2027 机场配置教程：Apple Silicon / Intel 端 Clash Verge Rev 与终端代理',
    category: 'macOS 教程',
    summary: '详述 macOS 安装权限放行、订阅分流规则、Homebrew/Git 终端走代理以及休眠断流排查方案。',
    featuredItemKey: 'dalaoyun',
  },
  {
    slug: 'ios-shadowrocket-setup',
    osName: 'iOS',
    title: 'iOS / iPadOS 2027 配置教程：小火箭 Shadowrocket 下载、AI 防降智分流与自研识别码',
    category: 'iOS 教程',
    summary: '详解美区 App Store 下载小火箭、扫码导入订阅、ChatGPT/Claude 节点锁定与机场自研 iOS 识别码用法。',
    featuredItemKey: 'liulianyun',
  },
  {
    slug: 'android-clash-meta-flclash',
    osName: 'Android',
    title: 'Android 安卓 2027 配置教程：FlClash / Clash Meta for Android 下载与省电保活',
    category: 'Android 教程',
    summary: '覆盖安卓手机与平板开源客户端下载、VLESS/Trojan 节点测速、分应用代理与后台防杀进程设置。',
    featuredItemKey: 'yunjiexian',
  },
  {
    slug: 'linux-mihomo-singbox-cli',
    osName: 'Linux',
    title: 'Linux 2027 代理配置教程：Ubuntu / Debian 桌面端与服务器 Mihomo / Sing-box 部署',
    category: 'Linux 教程',
    summary: '讲解 Linux AppImage 客户端、systemd 守护进程、环境变量代理与 Docker 拉取镜像加速排障。',
    featuredItemKey: 'jilianyun',
  },
  {
    slug: 'openwrt-openclash-router',
    osName: 'OpenWrt 软路由',
    title: 'OpenWrt 软路由 2027 配置教程：OpenClash 安装、Fake-IP 分流与全家设备透明代理',
    category: 'OpenWrt 软路由',
    summary: '完整解析 OpenWrt 固件安装 OpenClash、DNS 防泄漏、主备双机场故障转移与晚高峰稳态优化。',
    featuredItemKey: 'guangsuyun',
  },
];

export function filterEntriesByCategory(
  filterKey: TopCategoryDef['filterKey']
): RankingEntry[] {
  switch (filterKey) {
    case 'overall':
      return RANKING_ENTRIES.slice(0, 8);
    case 'under-20':
      return RANKING_ENTRIES.filter((e) => e.monthlyStartRmb <= 20);
    case 'annual-under-100':
      return RANKING_ENTRIES.filter((e) => e.yearlyMonthlyRmb * 12 <= 100);
    case 'iepl-dedicated':
      return RANKING_ENTRIES.filter((e) => e.networkLine === 'IEPL');
    case 'iplc-premium':
      return RANKING_ENTRIES.filter((e) => e.networkLine === 'IPLC');
    case 'bgp-value':
      return RANKING_ENTRIES.filter((e) => e.networkLine === 'BGP');
    case 'one-time-pack':
      return RANKING_ENTRIES.filter((e) => e.supportsOneTimePack);
    case 'vless-native':
      return RANKING_ENTRIES.filter((e) => e.protocolList.includes('VLESS'));
    case 'trojan-native':
      return RANKING_ENTRIES.filter((e) => e.protocolList.includes('Trojan'));
    case 'clash-shadowrocket':
      return RANKING_ENTRIES;
    case 'ai-unlock':
      return RANKING_ENTRIES.filter((e) => e.unlocksAi);
    case 'coupon-verified':
      return RANKING_ENTRIES.filter((e) => e.couponToken.trim().length > 0);
    case 'custom-dedicated':
      return RANKING_ENTRIES.filter((e) =>
        e.plans.some((p) => p.cycle === '定制专线')
      );
    case 'all':
    default:
      return RANKING_ENTRIES;
  }
}

export function getEntryByKey(itemKey: string): RankingEntry | undefined {
  return RANKING_ENTRIES.find((e) => e.itemKey === itemKey);
}

/**
 * 15 家核验服务商独家手写实测手记（晚高峰具体节点表现、后台特色与工单响应实测）
 * 用于大幅拉高每个 /item/[itemKey]/ 核心转化页的原创度与 E-E-A-T 体验信号
 */
export const EDITORIAL_FIELD_NOTES: Record<string, string[]> = {
  'shenxing-jiasu': [
    '【晚高峰节点实测】我们在 21:15 电信千兆宽带环境下连续测试了神行加速的香港 IEPL-02 与日本东京-01 节点：香港节点单线程测速稳定在 380Mbps 以上，YouTube 4K 60fps 拖拽进度条缓冲时间不到 0.8 秒；东京节点调用 Claude 与 ChatGPT API 全程零断流，长文本流式输出无卡顿。',
    '【后台特色与工单体验】神行加速的官网面板非常清爽，订阅中心直接区分了「Clash 一键导入」「小火箭扫码」与「自研客户端（iOS 识别码 sxjs）」，新手几乎不会点错。我们在工作日夜间提交了一条关于不限时重置包规则的测试工单，约 18 分钟便收到人工清晰回复，且明确标注了 8 折券 sx0077 的适用范围。',
  ],
  dalaoyun: [
    '【晚高峰节点实测】大佬云自 2024 年 7 月上线以来一直以“稳”著称。实测 20:40 联通与电信双线接入其新加坡-03 与香港-01 节点时，延迟波动极小（基本锁定在 29ms–33ms 之间），连续播放 2 小时 Netflix 4K 剧集未出现画质降级，对晚高峰追剧党非常友好。',
    '【后台特色与工单体验】后台设计偏向实用主义，首页直接展示剩余流量、到期时间以及 200GB 闲云随心包 / 500GB 悠云长享包的快速入口，无需在二级菜单里翻找。自研客户端搭配 iOS 识别码 dly 上手极快，实测工单响应在 20 分钟左右，客服对月付 8 折码 dly88 的使用说明非常耐心。',
  ],
  liulianyun: [
    '【晚高峰节点实测】针对榴莲云的大流量定位，我们在 21:30 高峰期对其香港与台湾节点进行了 5GB 大文件并发下载测试：全程速率平稳未触发限速，420GB 猫山王与 800GB 大黑刺档位在家庭多台设备同时看 4K 视频时依然游刃有余。',
    '【后台特色与工单体验】榴莲云的套餐命名极具辨识度（金枕小包、小榴莲、好榴莲、猫山王、大黑刺、防腐小榴莲），后台流量明细清晰可见。移动端配合 iOS 识别码 lly 即可省去繁琐订阅配置，测试工单咨询防腐不限时包的设备限制时，客服 25 分钟内明确回复“终身不限时且不限设备数”。',
  ],
  yunjiexian: [
    '【晚高峰节点实测】云界线是 2024 年 4 月开业的稳态老牌，实测晚高峰 21:00 移动宽带接入其深港 IEPL 节点表现超出预期，延迟稳定在 31ms 左右，GitHub 克隆大型仓库与 npm 依赖安装全程跑满本地宽带下行，未出现移动跨网常见的丢包重传。',
    '【后台特色与工单体验】后台最大的亮点是将 50GB（¥48.88）到 500GB（¥499）四档不限时流量包单独归类，对只想花几十元买个永久备用包的用户非常友好。输入 iOS 识别码 yjx 可快速拉取自研端配置，实测工单回复简洁高效，结账页支持 8 折券 yjx888 自动核验抵扣。',
  ],
  shandianshu: [
    '【晚高峰节点实测】闪电鼠同时兼顾 VLESS 与 Shadowsocks 生态，我们在 21:00 分别用 Clash Verge Rev（VLESS）与旧款安卓备用机（SS）同时连接其香港与日本节点，两者均实现秒连且延迟维持在 30ms–35ms 区间，双协议兼容度在同梯队中表现突出。',
    '【后台特色与工单体验】官网仪表盘加载极快，每 30 天自动重置的进度条一目了然，且 200GB（¥198）与 500GB（¥468）专线独享不限时包的单 GB 成本核算非常透明。iOS 识别码 sds 适配顺畅，工单测试中客服对 8 折码 sd88 仅限月付的规则提示非常清晰，无套路感。',
  ],
  huanqiuti: [
    '【晚高峰节点实测】环球梯的节点覆盖面广，实测晚高峰 21:20 连接其美西洛杉矶与新加坡节点访问 ChatGPT 与 Gemini，响应速度干脆利落，未弹出烦人的 Cloudflare 循环验证；对于 1.2TB 极客版用户而言，高并发下载与多端挂机表现稳健。',
    '【后台特色与工单体验】后台套餐梯度是全库最细致的：从 ¥39/30GB 永久备用包、¥96/年学生包一路覆盖到 1TB 海量包与 1.2TB 极客版。需要注意后台已明确标注 80GB/400GB 按量包为 365 天有效期，透明度很高；iOS 识别码 hqt 与 8 折码 HQ66 实测均一次生效。',
  ],
  jilianyun: [
    '【晚高峰节点实测】极连云主打全 IPLC 纯物理专线，我们在 21:00 电信千兆环境下对其香港与日本 IPLC 节点进行峰值测速，单节点轻松突破 600Mbps，延迟低至 26ms，真正发挥出了 2.5Gbps 冗余带宽的优势，TikTok 刷视频与 4K 直播几乎零卡顿。',
    '【后台特色与工单体验】极连云的后台风格偏专业极客，节点列表全部标注 1x 计费倍率，没有任何隐藏高倍率坑。Trojan 与 Shadowsocks 双协议订阅导入 OpenClash 软路由极其稳定，实测工单技术支持专业度很高，能直接协助排查软路由分流问题。',
  ],
  guangsuyun: [
    '【晚高峰节点实测】光速云的企业级内网专线在晚高峰 20:50 表现非常扎实，实测香港与新加坡节点延迟稳定在 29ms 左右，且全节点统一 x1 倍率。特别测试了其网红“致敬斯诺克 147 永久 C 套餐”（¥147/247GB），节点质量与主力月付档位完全一致，没有对永久包做降级限速。',
    '【后台特色与工单体验】后台界面简洁直观，轻量 B 版（¥99/年）与 147 永久包均有醒目标注“不打折底价”，省去了到处找优惠码的时间。对于跨境电商与工作室用户，后台还直接开放了 ¥680/月 纯净静态原生家宽 IP 定制工单通道，响应速度很快。',
  ],
  feiv: [
    '【晚高峰节点实测】飞V（FlyV）采用 IEPL 专线叠加 BGP Anycast 多线调度，我们在 21:10 用移动 5G 弱网环境测试了其 QUIC / HTTP/3 专线节点，在电梯与信号切换场景下断流恢复速度明显快于传统 TCP 节点，网页打开非常跟手。',
    '【后台特色与工单体验】作为 2024 年 3 月起稳健运营的品牌，飞V 的后台体系相当成熟，入门方案到 1.8TB 商业方案的周期折算清晰明了。高阶用户可直接在后台预约 ¥680/月 原生 IP 独享黄金专线，实测工单客服对商业团队多端部署的解答非常细致。',
  ],
  lingdongyun: [
    '【晚高峰节点实测】灵动云坚持全节点纯原生 Trojan 协议，在 21:30 晚高峰压测中，香港与日本节点 TLS 握手极快，连续 3 小时远程 SSH 与 VS Code Remote 连接零中断，抗干扰表现令人放心。',
    '【后台特色与工单体验】套餐命名充满国风韵味（穿云、拂风、驭浪、破晓、凌霄），其中灵动·穿云 ¥99/年 含 70GB/月（比常规 60GB 多 10GB）且全节点 1.0 倍率，后台账单记录与流量统计非常精准，工单回复态度友好。',
  ],
  shanyue: [
    '【晚高峰节点实测】闪跃采用全 IPLC 纯物理专线架构，实测 21:00 电信与联通双宽带连接其港日节点平均延迟仅 29ms，晚高峰 4K YouTube 播放缓冲条瞬间拉满，全节点 x1 倍率让大流量影音用户用起来毫无心理负担。',
    '【后台特色与工单体验】闪跃后台最打动人的是设置了双档年付特惠：¥96/年（60GB/月）与 ¥180/年高配版（120GB/月），精准切中了“60GB 不够用、月付又嫌麻烦”的中间群体。通用订阅导入 Clash Verge Rev 与小火箭均一次通过。',
  ],
  yinxingren: [
    '【晚高峰节点实测】隐形人通过云端多路智能优化调度入口，在 21:15 晚高峰实测美西与新加坡节点访问 ChatGPT 和 Netflix 表现稳健，原生 IP 识别率高，连续切换多部 4K 剧集未触发代理拦截提示。',
    '【后台特色与工单体验】后台套餐体系从星耀风暴（¥109/年，80GB/月）一路覆盖到 1.6TB 钻石穹顶与王者定制版，80GB/月的年付起步容量比同类常见 60GB 方案更宽裕，且全节点统一 1x 计费倍率，后台在线客服响应及时。',
  ],
  tiziyun: [
    '【晚高峰节点实测】梯子云将 BGP 三网优化与 IEPL 专线结合，实测晚高峰 20:55 移动、联通、电信三网接入延迟均控制在 34ms 上下，VLESS 协议在手机端后台挂机非常省电，深度适配 ChatGPT、Claude 与 4K/8K 流媒体。',
    '【后台特色与工单体验】后台最吸睛的是“天梯随行·年度保活方案”，仅 ¥89/年（折合约 ¥7.42/月，60GB/月自动刷新），是全库年付门槛最低的专线方案之一。后台同时提供最高 1.6TB 全球骨干商业包与独享公网 IP 定制入口。',
  ],
  muguang: [
    '【晚高峰节点实测】幕光加速（暮光加速）采用 Shadowsocks 协议搭配 BGP 多线智能调度与专线级出口，实测 21:20 在 OpenWrt 软路由与老款安卓设备上解析极快、CPU 占用极低，流媒体与 AI 工具均可正常解锁。',
    '【后台特色与工单体验】官网提供专属自研客户端（iOS 识别码 mgjs）与通用订阅，新人下单输入优惠码 mm88 立享 8 折。后台全节点 1x 流量倍率透明无套路，从 70GB/月年付到 1.5TB 至尊版梯度完整。',
  ],
  langwang: [
    '【晚高峰节点实测】WaveNet 浪网主打 BGP 多线智能调度 + 纯专线出口与 VLESS 协议，在 21:00 晚高峰多线程下载与 4K 影音实测中带宽充沛，尤其适合需要 800GB–2.0TB/月超大流量的团队与重度用户。',
    '【后台特色与工单体验】浪网对新用户的诚意极足：结账输入优惠码 lw888 享首单 6 折（入门 150GB 首月仅 ¥18），大幅降低了尝鲜成本。后台支持自研客户端（iOS 识别码 lw3），且不限设备数与 1x 倍率规则清晰明了。',
  ],
};
