export interface ProjectItem {
  id: string
  name: string
  summary: string
  category: 'desktop' | 'neovim' | 'web'
  language: string
  stack: string
  repoUrl: string
  homepageUrl?: string
  featured?: boolean
}

export interface StackRow {
  id: string
  label: string
  items: string[]
}

export interface SocialLinkItem {
  id: string
  label: string
  handle: string
  note: string
  href: string
}

const baseUrl = import.meta.env.BASE_URL

export const STUDIO_PROFILE = {
  brandZh: '龙吟工作室',
  brandEn: 'LongYinStudio',
  developer: '敬培全',
  motto: '我姓敬，敬不甘平凡的自己',
  bioCommand: ':s/IDE/neovim/g',
  bio: '全栈 · Arch Linux + Hyprland/KDE + Neovim',
  avatar: `${baseUrl}images/head.webp`,
  beianIcon: `${baseUrl}images/beian.webp`,
  githubUrl: 'https://github.com/LongYinStudio',
  blogUrl: 'https://blog.longyinstudio.cn/',
  websiteUrl: 'https://www.longyinstudio.cn/',
  bilibiliUrl: 'https://space.bilibili.com/454410111',
  qq: '1606776851',
  qqLink: 'https://wpa.qq.com/msgrd?v=3&uin=1606776851&site=qq&menu=yes',
  wechat: 'JAVA1606776851',
  copyright: '© 2019–2026 龙吟工作室',
  icpNumber: '蜀ICP备20023129号',
  icpUrl: 'https://beian.miit.gov.cn',
  policeNumber: '川公网安备 51132102000187号',
  policeUrl: 'http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=51132102000187'
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'devcrate',
    name: 'DevCrate',
    summary: '用 Tauri 写的跨平台开发者小工具合集，支持 Linux、macOS 和 Windows。',
    category: 'desktop',
    language: 'TypeScript',
    stack: 'Tauri · Desktop',
    repoUrl: 'https://github.com/LongYinStudio/DevCrate',
    featured: true
  },
  {
    id: 'video-downloader',
    name: 'video-downloader',
    summary: 'Tauri + Vue + yt-dlp 封装的桌面端视频下载器，省去记命令行参数的麻烦。',
    category: 'desktop',
    language: 'Vue',
    stack: 'Tauri · Vue 3 · yt-dlp',
    repoUrl: 'https://github.com/LongYinStudio/video-downloader',
    featured: true
  },
  {
    id: 'suda-nvim',
    name: 'suda.nvim',
    summary: 'Neovim 提权读写只读文件的插件，不改 buffer URI，不干扰 LSP 工作。',
    category: 'neovim',
    language: 'Lua',
    stack: 'Neovim · Lua',
    repoUrl: 'https://github.com/LongYinStudio/suda.nvim',
    featured: true
  },
  {
    id: 'rubiks-cube-solver',
    name: 'rubiks-cube-solver',
    summary: 'TypeScript + 3D 视图实现的三阶魔方状态录入、求解与步骤回放。',
    category: 'web',
    language: 'TypeScript',
    stack: 'TypeScript · Three.js',
    repoUrl: 'https://github.com/LongYinStudio/rubiks-cube-solver',
    featured: true
  },
  {
    id: 'termreq',
    name: 'TermReq',
    summary: 'Go 写的终端 HTTP 调试客户端，纯键盘操作，留在终端里顺手测接口。',
    category: 'neovim',
    language: 'Go',
    stack: 'Go · TUI',
    repoUrl: 'https://github.com/LongYinStudio/TermReq'
  },
  {
    id: 'krunner-zeal',
    name: 'krunner-zeal',
    summary: 'KDE Plasma 6 KRunner 插件，输入 z <关键词> 直接搜索本地 Zeal 离线文档。',
    category: 'desktop',
    language: 'Python',
    stack: 'KDE · D-Bus · Python',
    repoUrl: 'https://github.com/LongYinStudio/krunner-zeal'
  },
  {
    id: 'ts-error-translator',
    name: 'ts-error-translator-plus.nvim',
    summary: '把 Neovim 里冗长的 TypeScript 报错诊断翻译成更好理解的中英文说明。',
    category: 'neovim',
    language: 'Lua',
    stack: 'Neovim · TypeScript',
    repoUrl: 'https://github.com/LongYinStudio/ts-error-translator-plus.nvim'
  },
  {
    id: 'dotfiles',
    name: 'dotfiles',
    summary: '自用的 Arch Linux、Hyprland、Neovim、Kitty 与 Tmux 桌面环境配置。',
    category: 'neovim',
    language: 'Lua',
    stack: 'Arch · Hyprland · Neovim',
    repoUrl: 'https://github.com/LongYinStudio/dotfiles'
  },
  {
    id: 'coolapk-monitor',
    name: 'Coolapk-Trade-Monitor',
    summary: '定时蹲守酷安二手数码区指定机型的新帖，匹配后第一时间推送到手机。',
    category: 'desktop',
    language: 'Python',
    stack: 'Python · Automation',
    repoUrl: 'https://github.com/LongYinStudio/Coolapk-Trade-Monitor'
  },
  {
    id: 'blog',
    name: 'blog',
    summary: '基于 VitePress 的个人博客，记一些开发笔记、踩坑记录和 Linux 折腾过程。',
    category: 'web',
    language: 'Vue',
    stack: 'VitePress · Markdown',
    repoUrl: 'https://github.com/LongYinStudio/blog',
    homepageUrl: 'https://blog.longyinstudio.cn/'
  },
  {
    id: 'property-management',
    name: 'property-management',
    summary: 'Spring Boot 3 + Vue 3 前后端分离的住宅小区物业管理系统。',
    category: 'web',
    language: 'Java',
    stack: 'Spring Boot 3 · Vue 3',
    repoUrl: 'https://github.com/LongYinStudio/property-management'
  },
  {
    id: 'packaging',
    name: 'PKGBUILDs & homebrew-tap',
    summary: '维护个人开源项目的 Arch AUR PKGBUILD 和 Homebrew 打包配方。',
    category: 'neovim',
    language: 'Shell',
    stack: 'AUR · Homebrew',
    repoUrl: 'https://github.com/LongYinStudio/PKGBUILDs'
  }
]

export const STACK_ROWS: StackRow[] = [
  {
    id: 'environment',
    label: '日常环境',
    items: ['Arch Linux', 'Hyprland / KDE', 'Neovim', 'Kitty', 'Tmux']
  },
  {
    id: 'languages',
    label: '编程语言',
    items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'Rust', 'Go', 'Lua', 'C / C++', 'Shell']
  },
  {
    id: 'frontend',
    label: '前端与桌面',
    items: ['Vue 3', 'Vite', 'Tauri', 'Electron', 'React', 'Three.js', 'Tailwind CSS']
  },
  {
    id: 'backend',
    label: '后端与数据',
    items: ['Spring Boot', 'Node.js', 'MySQL', 'PostgreSQL', 'Redis', 'MongoDB', 'Kafka', 'DuckDB']
  },
  {
    id: 'ops',
    label: '构建与部署',
    items: ['Docker', 'Podman', 'Kubernetes', 'Nginx', 'GitHub Actions', 'AUR / Homebrew']
  }
]

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@LongYinStudio',
    note: '开源仓库与日常提交',
    href: STUDIO_PROFILE.githubUrl
  },
  {
    id: 'blog',
    label: '技术博客',
    handle: 'blog.longyinstudio.cn',
    note: '笔记、踩坑与折腾记录',
    href: STUDIO_PROFILE.blogUrl
  },
  {
    id: 'bilibili',
    label: 'Bilibili',
    handle: 'UID 454410111',
    note: '项目演示与工具分享',
    href: STUDIO_PROFILE.bilibiliUrl
  }
]
