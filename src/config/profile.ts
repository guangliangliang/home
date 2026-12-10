// 个人主页配置文件
// 修改这里的配置来更新页面内容
import logoSrc from "@/assets/image/logo.png";
import qrBorderWatchman from "@/assets/image/qrcode/border-watchman.jpg";
import qrVillageGuard from "@/assets/image/qrcode/village-guard.jpg";
import qrIndustryCalculator from "@/assets/image/qrcode/industry-calculator.jpg";
import qrParentToolkit from "@/assets/image/qrcode/parent-toolkit.jpg";
import wxBerryRabbit from "@/assets/image/creative/wechat-berry-rabbit.png";
import wxWuxing from "@/assets/image/creative/wechat-wuxing.png";
import wxAnpai from "@/assets/image/creative/wechat-anpai.png";
import dyTaotaoEmoji from "@/assets/image/creative/douyin-taotao-emoji.jpg";
import dyBalloonEffect from "@/assets/image/creative/douyin-balloon-effect.jpg";
import dyPenetrationEffect from "@/assets/image/creative/douyin-penetration-effect.jpg";
import qrMingyuehou from "@/assets/image/qrcode/mingyuehou.jpg";
import dyVideo1 from "@/assets/image/douyin/video-1.png";
import dyVideo2 from "@/assets/image/douyin/video-2.png";
import dyVideo3 from "@/assets/image/douyin/video-3.png";
import dyAvatar from "@/assets/image/douyin/avatar.png";
import dyQrcode from "@/assets/image/douyin/qrcode.png";
export interface Project {
  name: string;
  description: string;
  url: string;
  tags: string[];
  icon?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Skill {
  name: string;
  url: string;
}

export interface MiniProgram {
  name: string;
  description: string;
  qrcode: string;
  tags: string[];
}

export interface WechatArticle {
  title: string;
  description: string;
  url: string;
}

export interface WechatAccount {
  name: string;
  description: string;
  qrcode: string;
  tags: string[];
  articles: WechatArticle[];
}

// 抖音精选视频
export interface DouyinVideo {
  title: string;
  cover: string;
  views: string;
  url: string;
}

// 抖音账号模块
export interface DouyinAccount {
  name: string;
  douyinId: string;
  avatar: string;
  description: string;
  homepageUrl: string;
  qrcode: string;
  videos: DouyinVideo[];
}

// 表情 / 特效条目（二维码卡片）
export interface CreativeItem {
  name: string;
  description: string;
  qrcode: string;
  tags?: string[];
}

// 平台下的一个分类，如「微信表情」「微信表情包特效」
export interface CreativeGroup {
  title: string;
  icon: string;
  items: CreativeItem[];
}

// 平台模块，如「微信」「抖音」
export interface CreativePlatform {
  name: string;
  icon: string;
  scanHint: string;
  theme: "wechat" | "douyin";
  groups: CreativeGroup[];
}

export interface ProfileConfig {
  // 基本信息
  name: string;
  title: string;
  avatar: string;
  bio: string;
  location: string;
  email: string;

  // 社交链接
  socialLinks: SocialLink[];

  // 项目列表
  projects: Project[];

  // 技能标签
  skills: Skill[];

  // 小程序列表
  miniPrograms: MiniProgram[];

  // 微信公众号与精选文章
  wechatAccount: WechatAccount;

  // 表情 / 特效平台模块（微信、抖音 ...）
  creativePlatforms: CreativePlatform[];

  // 抖音账号与精选视频
  douyinAccount: DouyinAccount;

  // 备案信息
  icp: {
    number: string;
    url: string;
    gongan: string;
    gonganUrl: string;
  };
}

export const profileConfig: ProfileConfig = {
  name: "光亮亮",
  title: "前端工程师",
  avatar: logoSrc || "https://api.dicebear.com/7.x/avataaars/svg?seed=dev",
  bio: "热爱编程，专注前端开发，喜欢探索新技术。致力于创造优秀的用户体验。",
  location: "中国·北京",
  email: "17600498920@163.com",
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/guangliangliang",
      icon: "github",
    },
    {
      name: "掘金",
      url: "https://juejin.cn/user/747323639998014",
      icon: "book",
    },
  ],

  projects: [
    {
      name: "个人博客",
      description: "个人博客网站",
      url: "https://guangliangliang.github.io/",
      tags: ["Vue3"],
      icon: "🧭",
    },
    {
      name: "导航系统",
      description: "个人导航网站，收集常用的开发工具和资源",
      url: "http://navigation.lingliang.top/",
      tags: ["Vue3", "Vite", "导航"],
      icon: "🧭",
    },
    {
      name: "精忠报国系统",
      description: "基于 Vue3 构建的后台管理系统",
      url: "http://admin.lingliang.top/",
      tags: ["Vue3", "Admin", "管理系统"],
      icon: "📝",
    },
    {
      name: "地图功能展示",
      description: "地图功能展示，包含常用地图组件和交互功能",
      url: "http://map.lingliang.top/",
      tags: ["地图"],
      icon: "🥾",
    },
    {
      name: "简历展示",
      description: "个人简历展示页面，包含个人信息和技能展示",
      url: "http://resume.lingliang.top/",
      tags: ["简历"],
      icon: "📄",
    },
    {
      name: "免费API",
      description: "免费API接口集合，提供各类常用开放接口供开发使用",
      url: "http://free.lingliang.top/",
      tags: ["API", "免费资源", "后端"],
      icon: "🔌",
    },
    {
      name: "开发工具",
      description: "在线开发工具集合，包含前端开发常用辅助工具",
      url: "http://tools.lingliang.top/",
      tags: ["开发工具", "效率", "实用工具"],
      icon: "🛠️",
    },
    {
      name: "AI工具集",
      description: "AI工具集合，包含各类人工智能工具和应用",
      url: "https://ai.lingliang.top/",
      tags: ["AI", "人工智能", "工具"],
      icon: "🤖",
    },
    {
      name: "游戏集合",
      description: "游戏合集，包含各类有趣的在线游戏",
      url: "http://games.lingliang.top/",
      tags: ["游戏", "娱乐", "在线游戏"],
      icon: "🎮",
    },
  ],

  skills: [
    { name: "Vue.js", url: "https://vuejs.org/" },
    { name: "React", url: "https://react.dev/" },
    { name: "TypeScript", url: "https://www.typescriptlang.org/" },
    { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "HTML/CSS", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { name: "Node.js", url: "https://nodejs.org/" },
    { name: "Webpack", url: "https://webpack.js.org/" },
    { name: "Vite", url: "https://vitejs.dev/" },
  ],

  miniPrograms: [
    {
      name: "边境守夜人",
      description: "边境题材守夜策略小游戏，体验值守与巡逻的紧张决策",
      qrcode: qrBorderWatchman,
      tags: ["游戏", "策略", "小程序"],
    },
    {
      name: "守卫村庄",
      description: "塔防式村庄防守小游戏，布置防线抵御一波波来敌",
      qrcode: qrVillageGuard,
      tags: ["游戏", "塔防", "小程序"],
    },
    {
      name: "行业计算器",
      description: "面向行业场景的在线计算工具，快速完成常用参数换算",
      qrcode: qrIndustryCalculator,
      tags: ["工具", "计算器", "效率"],
    },
    {
      name: "家长工具库",
      description: "面向家长的实用工具合集，辅助日常育儿与学习管理",
      qrcode: qrParentToolkit,
      tags: ["工具", "家庭教育", "实用"],
    },
  ],
  wechatAccount: {
    name: "明月后",
    description: "分享心理学文章与实用生活技巧，在日常里理解自己，把想法慢慢变成行动。",
    qrcode: qrMingyuehou,
    tags: ["心理学", "实用技巧"],
    articles: [
      {
        title: "真正拉开差距的，往往是那些没人看见的日子",
        description: "在缺少反馈的日子里，理解坚持与积累的意义。",
        url: "https://mp.weixin.qq.com/s/ZyIybsm7SQ1imRnYB8MYCw",
      },
      {
        title: "一个人真正的底气，不是聪明，是相信自己",
        description: "看见自我怀疑，学着建立对自己的信任。",
        url: "https://mp.weixin.qq.com/s/eVrF45H1vqx9OcZZRsmM8Q",
      },
      {
        title: "很多人输的不是努力，而是从来没有复盘",
        description: "通过复盘，把每次经历转化成可积累的经验。",
        url: "https://mp.weixin.qq.com/s/uUfRilkDB9RqGIv9r1HwHg",
      },
    ],
  },
  creativePlatforms: [
    {
      name: "微信表情与特效",
      icon: "💬",
      scanHint: "用微信扫一扫，添加表情 / 玩特效",
      theme: "wechat",
      groups: [
        {
          title: "微信表情",
          icon: "🐰",
          items: [
            {
              name: "莓莓垂耳兔",
              description: "软萌垂耳兔表情包，草莓与爱心的甜甜日常",
              qrcode: wxBerryRabbit,
              tags: ["表情包", "可爱", "兔子"],
            },
          ],
        },
        {
          title: "微信表情包特效",
          icon: "✨",
          items: [
            {
              name: "五行",
              description: "五行主题特效，火焰缠绕的酷炫人像效果",
              qrcode: wxWuxing,
              tags: ["特效", "五行", "火焰"],
            },
            {
              name: "安排",
              description: "墨镜拳头表情，一句话把事情安排得明明白白",
              qrcode: wxAnpai,
              tags: ["特效", "搞怪", "安排"],
            },
          ],
        },
        {
          title: "微信视频号特效",
          icon: "🎬",
          items: [],
        },
      ],
    },
    {
      name: "抖音表情与特效",
      icon: "🎵",
      scanHint: "打开抖音搜索页扫一扫，解锁表情 / 特效",
      theme: "douyin",
      groups: [
        {
          title: "抖音表情包",
          icon: "😀",
          items: [
            {
              name: "兔耳桃桃的聊天日常",
              description: "兔耳桃桃的精彩表情，聊天日常更有趣",
              qrcode: dyTaotaoEmoji,
              tags: ["表情包", "抖音", "桃桃"],
            },
          ],
        },
        {
          title: "抖音特效",
          icon: "🎇",
          items: [
            {
              name: "夜市气球枪",
              description: "夜市人气玩法，气球射击特效挑战",
              qrcode: dyBalloonEffect,
              tags: ["特效", "游戏", "气球枪"],
            },
            {
              name: "一发穿缝",
              description: "精准出击，一发穿缝的硬核特效挑战",
              qrcode: dyPenetrationEffect,
              tags: ["特效", "挑战", "精准"],
            },
          ],
        },
      ],
    },
  ],
  douyinAccount: {
    name: "扫尘客",
    douyinId: "69818824960",
    avatar: dyAvatar,
    description: "借几则寓言，聊人性与处世。",
    homepageUrl: "https://www.douyin.com/user/MS4wLjABAAAAeFkN8OfXNLUycOWlakHQ887wUV89qfFlvAyPCgVzvXVxOUybS9UT77yeRAo-lmob?from_tab_name=main",
    qrcode: dyQrcode,
    videos: [
      {
        title: "别急证明",
        cover: dyVideo1,
        views: "",
        url: "https://www.douyin.com/video/7682816231346359552",
      },
      {
        title: "别造轮子",
        cover: dyVideo2,
        views: "",
        url: "https://www.douyin.com/video/7683166796228169003",
      },
      {
        title: "别怕开口",
        cover: dyVideo3,
        views: "",
        url: "https://www.douyin.com/video/7682020607097163049",
      },
    ],
  },
  icp: {
    number: "京 ICP 备 2026005080 号",
    url: "https://beian.miit.gov.cn/",
    gongan: "京公网安备 11010702003005 号",
    gonganUrl:
      "https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=11010702003005",
  },
};
