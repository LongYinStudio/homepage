export interface ProjectItem {
  id: string
  name: string
  tagline: string
  description: string
  category: 'desktop' | 'neovim' | 'web'
  language: string
  langColor: string
  tags: string[]
  repoUrl: string
  homepageUrl?: string
  featured?: boolean
}

export interface StackGroup {
  id: string
  title: string
  subtitle: string
  items: string[]
}

export interface LegacyPortalItem {
  id: string
  title: string
  description: string
  href: string
  badge: string
  external: boolean
  note?: string
}

const baseUrl = import.meta.env.BASE_URL

export const STUDIO_PROFILE = {
  brandZh: '龙吟工作室',
  brandEn: 'LongYinStudio',
  motto: '我姓敬，敬不甘平凡的自己',
  bioCommand: ':s/IDE/neovim/g',
  headline: '打造极速、趁手的工具与全栈体验',
  summary:
    '一名持续学习的全栈开发者。热衷于 Tauri + Vue 跨平台桌面应用、Neovim 插件生态、Arch Linux / Hyprland 桌面工作流以及各类有趣且实用的开源软件。',
  avatar: `${baseUrl}images/head.webp`,
  heroBg: `${baseUrl}images/bg.webp`,
  beianIcon: `${baseUrl}images/beian.webp`,
  githubUrl: 'https://github.com/LongYinStudio',
  blogUrl: 'https://blog.longyinstudio.cn/',
  websiteUrl: 'https://www.longyinstudio.cn/',
  bilibiliUrl: 'https://space.bilibili.com/454410111',
  qq: '1606776851',
  qqLink: 'https://wpa.qq.com/msgrd?v=3&uin=1606776851&site=qq&menu=yes',
  wechat: 'JAVA1606776851',
  copyright: '© 2019–2026 LongYinStudio · 龙吟工作室',
  icpNumber: '蜀ICP备20023129号',
  icpUrl: 'https://beian.miit.gov.cn',
  policeNumber: '川公网安备 51132102000187号',
  policeUrl: 'http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=51132102000187'
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'devcrate',
    name: 'DevCrate',
    tagline: '聚码成匣 · 跨平台开发者工具箱',
    description: '基于 Tauri 构建的极速、跨平台开发者百宝箱，原生支持 Linux、macOS 与 Windows，开箱即用。',
    category: 'desktop',
    language: 'TypeScript',
    langColor: '#3178c6',
    tags: ['Tauri', 'Desktop', 'DevTools'],
    repoUrl: 'https://github.com/LongYinStudio/DevCrate',
    featured: true
  },
  {
    id: 'video-downloader',
    name: 'video-downloader',
    tagline: '全平台视频下载桌面端',
    description: '基于 Tauri + Vue + yt-dlp 打造的全平台视频下载软件，兼顾轻量化体积与流畅交互。',
    category: 'desktop',
    language: 'Vue',
    langColor: '#42b883',
    tags: ['Tauri', 'Vue 3', 'yt-dlp'],
    repoUrl: 'https://github.com/LongYinStudio/video-downloader',
    featured: true
  },
  {
    id: 'suda-nvim',
    name: 'suda.nvim',
    tagline: 'Neovim 透明 Sudo 提权读写插件',
    description: '优雅且透明的 Neovim Sudo 读写插件，不依赖虚拟 URI Hack，无缝兼容 LSP 与现代插件生态。',
    category: 'neovim',
    language: 'Lua',
    langColor: '#2c68c9',
    tags: ['Neovim', 'Lua', 'LSP'],
    repoUrl: 'https://github.com/LongYinStudio/suda.nvim',
    featured: true
  },
  {
    id: 'rubiks-cube-solver',
    name: 'rubiks-cube-solver',
    tagline: '三阶魔方 3D 智能还原与教学',
    description: '使用 TypeScript 与 3D 渲染技术构建的三阶魔方智能求解、交互旋转与可视化教学系统。',
    category: 'web',
    language: 'TypeScript',
    langColor: '#3178c6',
    tags: ['TypeScript', '3D', 'Algorithm'],
    repoUrl: 'https://github.com/LongYinStudio/rubiks-cube-solver',
    featured: true
  },
  {
    id: 'termreq',
    name: 'TermReq',
    tagline: '终端 HTTP Client TUI',
    description: '专为键盘流开发者设计的 Go 语言终端 HTTP 请求调试工具，轻量、高效、零鼠标依赖。',
    category: 'neovim',
    language: 'Go',
    langColor: '#00add8',
    tags: ['Go', 'TUI', 'HTTP'],
    repoUrl: 'https://github.com/LongYinStudio/TermReq'
  },
  {
    id: 'krunner-zeal',
    name: 'krunner-zeal',
    tagline: 'KDE Plasma 6 KRunner 文档插件',
    description: '通过 z <关键词> 或 z <文档集>:<关键词> 快捷呼出并搜索本地 Zeal 离线技术文档。',
    category: 'desktop',
    language: 'Python',
    langColor: '#3776ab',
    tags: ['KDE Plasma', 'D-Bus', 'Python'],
    repoUrl: 'https://github.com/LongYinStudio/krunner-zeal'
  },
  {
    id: 'ts-error-translator',
    name: 'ts-error-translator-plus.nvim',
    tagline: 'TypeScript 诊断信息中文翻译',
    description: '将晦涩难懂的 TypeScript 编译器错误信息（diagnostic）实时转换为简明清晰的中文与英文提示。',
    category: 'neovim',
    language: 'Lua',
    langColor: '#2c68c9',
    tags: ['Neovim', 'TypeScript', 'DX'],
    repoUrl: 'https://github.com/LongYinStudio/ts-error-translator-plus.nvim'
  },
  {
    id: 'dotfiles',
    name: 'dotfiles',
    tagline: 'Linux / Neovim / Hyprland 环境配置',
    description: '个人主力开发工作流配置合集：Neovim、Hyprland、i3、Kitty、Tmux、Btop 与 Dunst 等。',
    category: 'neovim',
    language: 'Lua',
    langColor: '#2c68c9',
    tags: ['ArchLinux', 'Hyprland', 'Neovim'],
    repoUrl: 'https://github.com/LongYinStudio/dotfiles'
  },
  {
    id: 'coolapk-monitor',
    name: 'Coolapk-Trade-Monitor',
    tagline: '酷安二手数码上新实时监控',
    description: '定时追踪酷安二手交易区特定机型新帖，第一时间将价格、描述与链接推送至手机端。',
    category: 'desktop',
    language: 'Python',
    langColor: '#3776ab',
    tags: ['Python', 'Automation', 'Push'],
    repoUrl: 'https://github.com/LongYinStudio/Coolapk-Trade-Monitor'
  },
  {
    id: 'blog',
    name: 'blog',
    tagline: '龙吟个人技术博客',
    description: '基于 VitePress 搭建的个人技术沉淀与学习笔记站，记录全栈踩坑与折腾日记。',
    category: 'web',
    language: 'Vue',
    langColor: '#42b883',
    tags: ['VitePress', 'Vue', 'Markdown'],
    repoUrl: 'https://github.com/LongYinStudio/blog',
    homepageUrl: 'https://blog.longyinstudio.cn/'
  },
  {
    id: 'property-management',
    name: 'property-management',
    tagline: '住宅小区物业管理系统',
    description: '采用 Spring Boot 3 + Vue 3 前后端分离架构构建的完整小区物业管理业务系统。',
    category: 'web',
    language: 'Java',
    langColor: '#ed8b00',
    tags: ['Spring Boot 3', 'Vue 3', 'Full-Stack'],
    repoUrl: 'https://github.com/LongYinStudio/property-management'
  },
  {
    id: 'packaging',
    name: 'PKGBUILDs & homebrew-tap',
    tagline: 'AUR 与 Homebrew 软件分发维护',
    description: '为 Arch Linux AUR 与 macOS/Linux Homebrew 维护个人开源项目与常用软件打包配方。',
    category: 'neovim',
    language: 'Shell',
    langColor: '#4eaa25',
    tags: ['AUR', 'Homebrew', 'Packaging'],
    repoUrl: 'https://github.com/LongYinStudio/PKGBUILDs'
  }
]

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'languages',
    title: '编程语言',
    subtitle: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'Rust', 'Lua', 'Shell', 'C / C++', 'Go']
  },
  {
    id: 'frontend',
    title: '前端与跨平台桌面',
    subtitle: 'Frontend & Desktop',
    items: ['Vue 3', 'Vite', 'Tauri', 'Electron', 'React', 'Tailwind CSS', 'Three.js', 'HTML5 / CSS3']
  },
  {
    id: 'backend',
    title: '后端与数据存储',
    subtitle: 'Backend & Data',
    items: ['Spring Boot', 'Node.js', 'MySQL', 'PostgreSQL', 'Redis', 'MongoDB', 'Kafka', 'DuckDB']
  },
  {
    id: 'devops',
    title: '工作流与云原生',
    subtitle: 'Linux & DevOps',
    items: ['Arch Linux', 'Neovim', 'Hyprland', 'Docker', 'Podman', 'Kubernetes', 'GitHub Actions', 'Nginx']
  }
]

export const LEGACY_PORTALS: LegacyPortalItem[] = [
  {
    id: 'blog',
    title: '龙吟技术博客',
    description: '记录全栈开发、Linux 折腾、Neovim 配置与算法笔记的知识库。',
    href: 'https://blog.longyinstudio.cn/',
    badge: 'blog.longyinstudio.cn',
    external: true
  },
  {
    id: 'bilibili',
    title: 'Bilibili 频道',
    description: '分享项目演示视频、桌面工作流与实用开源工具体验。',
    href: 'https://space.bilibili.com/454410111',
    badge: 'UID 454410111',
    external: true
  }
]
