/**
 * 全站配置中心。改站名、域名、外链地址都在这里改一处即可。
 */

// 博客正式域名。
export const SITE_URL = 'https://ibve.org';

export const SITE_TITLE = 'ibve · AI 前沿';
export const SITE_DESCRIPTION =
  '追踪全球 AI 实时热点与大模型前沿动态，提供国内外 AI 大模型排行榜、API 价格参数对比、按场景选型指南及深度技术实战教程。';

// 品牌实体信息，用于全站 Organization / WebSite 结构化数据。
export const SITE_NAME = 'ibve · AI 前沿';
export const SITE_LOGO = '/logo.png';
// 首页专用标题：吃到核心关键词，避免首页只有品牌词。
export const HOME_TITLE =
  'ibve · AI 前沿 — 2026 AI大模型排行榜 · AI热点新闻 · 模型对比选型与实战指南';
// 有官方 X / Twitter 账号时填 @handle，留空则不输出 twitter:site。
export const TWITTER_HANDLE = '';

// Google Search Console 站点验证码（留空则不输出该 meta）。
export const GOOGLE_SITE_VERIFICATION = 'k_IVQLO6cVD7hCiamSbc40DBQ54aj3eKdizUVzz53Zg';

// 引流目标：文章正文里按需自然引用，不做全站硬广。
// 换域名或加 UTM 只需改这一处。
export const RDVCC_URL = 'https://rdvcc.com';
export const RDVCC_BRAND = '融达虚拟信用卡';

// 带 UTM 参数的落地链接，便于在主站分析里区分博客带来的流量。
// 想让某个文章内链接带追踪时用它；纯自然链接直接写 Markdown 即可。
export const rdvccLink = (path = '/', campaign = 'blog') =>
  `${RDVCC_URL}${path}?utm_source=ibve&utm_medium=article&utm_campaign=${campaign}`;

// 友情链接（页脚展示）。名称按各站实际定位来写，便于读者判断要不要点。
// 增删改只需改这里；主站放最后并单独标注。
//
// nofollow: 全站页脚链接会出现在每个页面上，指向同一变现链条的商业站时容易被判成
// 链接网络。这类链接标 nofollow——读者照常能点，但不传递权重，避免影响自身收录。
type FriendLink = {
  name: string;
  href: string;
  desc: string;
  nofollow?: boolean;
};

export const FRIEND_LINKS: FriendLink[] = [
  {
    name: 'AI 服务指南',
    href: 'https://ponr.org/',
    desc: '海外与国内 AI 的订阅开通与使用指南',
  },
  {
    name: '读懂 AI',
    href: 'https://forlines.org/',
    desc: '把复杂的 AI 讲成听得懂的话',
  },
  {
    name: 'IE9 · AI 前沿',
    href: 'https://ie9.cc/',
    desc: 'AI 资讯、工具教程与评测对比',
  },
  {
    name: 'AI Pulse',
    href: 'https://aipulse.vip/',
    desc: 'AI 前沿资讯、工具与精选资源',
  },
  {
    name: 'AI Plus 订阅',
    href: 'https://aiplussub.com/',
    desc: '海外 AI 会员订阅与充值服务',
    nofollow: true,
  },
  {
    name: 'Claude 代订阅',
    href: 'https://aidingyue.net/',
    desc: 'Claude Pro / Max 代订阅与礼品卡，官方邮件直发',
    nofollow: true,
  },
  {
    name: RDVCC_BRAND,
    href: RDVCC_URL,
    desc: 'USDT 开卡的海外虚拟信用卡',
  },
];

// 导航栏
export const NAV_LINKS = [
  { label: '首页', href: '/' },
  { label: 'AI热点', href: '/news/' },
  { label: '大模型榜', href: '/models/' },
  { label: '文章', href: '/blog/' },
  { label: '关于', href: '/about/' },
];

// 每页文章数（分页用）
export const POSTS_PER_PAGE = 9;

// 标签页少于这个篇数就不值得单独进索引：只有一两篇文章的标签页没有独立内容，
// 却会占掉新站有限的抓取预算。低于阈值的标签页仍可正常访问、仍传递链接，
// 但会带 noindex 并从 sitemap 中排除。
export const TAG_INDEX_MIN_POSTS = 3;
