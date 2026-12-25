import type { Locale } from './i18n';

/**
 * The words of the site's own frame — nav, home page, notices — in each
 * language. The documentation itself lives in `content/docs`.
 *
 * Names of components and of what is in the app's windows are the app's own
 * (its `res/locales` and the `<meta>` of its components).
 */
const zh = {
  fullName: 'AnimeLogon：锁屏引擎',
  description:
    '适用于 Windows 10 和 Windows 11 的锁屏引擎，用于显示动态锁屏，支持视频、网页和图片壁纸，并可在壁纸上放置时钟、日历、媒体控制、音频频谱等组件。',
  docs: '文档',
  guide: '使用指南',
  create: '创作指南',
  download: '下载',
  copyMarkdown: '复制 Markdown',
  open: '打开方式',
  untranslated: '这一页还没有英文版，下面是中文原文。',

  themes: '主题',
  themesBody: '视频、网页和图片均可作为壁纸，与组件一起保存为主题。多个主题可以按时间间隔、每次锁屏或时段轮播。',
  themesLink: '主题库',
  play: '播放',
  pause: '暂停',
  lockScreens: {
    waterfall: '流动的瀑布，以及时钟、封面卡和音频频谱',
    aurora: '变幻的极光，以及叠排时钟和月历',
    blossom: '随风摆动的花枝，以及时钟',
    autumn: '湖边的秋林，以及时钟',
    cliff: '星空下的悬崖，时钟位于悬崖之后',
    dusk: '暮色中的山与湖面，以及时钟',
    milky: '山谷上方的银河，以及时钟和播放控制',
  },

  components: '组件',
  componentsBody: '内置时钟、日历、媒体控制、音频频谱等组件，外观和位置均可调整。自定义组件使用 ALC（类 HTML/CSS 语法）编写。',
  builtIn: '内置组件',
  componentDevelopment: '组件开发',
  tiles: {
    flip: '翻页时钟',
    controls: '播放控制',
    calendar: '月历',
    analog: '指针时钟',
    date: '日期卡',
    battery: '电量环',
  },

  editorBody: '将图片、PSD 文件或视频制作为主题，支持图层、抠图、动态效果、骨骼和关键帧。',
  editorLink: 'Editor 文档',
  editorPicture: 'Editor 中打开的工程：图层、舞台、时间轴和属性',

  install: '安装',
  firstTheme: '设置第一个主题',
  import: '导入',
  troubleshooting: '疑难解答',
  projects: 'Editor 工程',
  quickStart: '编写第一个组件',
  examples: '组件示例',
  movingLandscape: '制作动态风景壁纸',

  requirements: ['x64：Windows 10 或 Windows 11', 'ARM64：Windows 11'],
  mirror: 'GitCode 镜像',
  changelog: '更新日志',
  license: 'MPL 2.0 + Commons Clause',
  security: '安全政策',

  downloadPage: {
    title: '让锁屏动起来',
    description: '下载 AnimeLogon 安装程序，适用于 Windows 10 和 Windows 11。',
    button: '下载 AnimeLogon',
    source: '下载源',
    requirements: '系统要求',
    processor: '处理器',
    system: '系统',
    windows10and11: 'Windows 10、Windows 11',
    signed: '安装程序有代码签名',
    signedBody: '新版本刚发布时，Windows 仍可能显示「Windows 已保护你的电脑」。请选择「更多信息」›「仍要运行」。',
    installGuide: '安装指南',
    allReleases: '全部版本',
  },
};

const en: typeof zh = {
  fullName: 'AnimeLogon: Lock Screen Engine',
  description:
    'A lock screen engine for Windows 10 and Windows 11. It shows live lock screens with video, web page and picture wallpapers, and clocks, calendars, media controls, audio spectrums and other components over them.',
  docs: 'Documentation',
  guide: 'User guide',
  create: 'Creator guide',
  download: 'Download',
  copyMarkdown: 'Copy Markdown',
  open: 'Open in',
  untranslated: 'This page has not been translated into English yet. The Chinese original is shown below.',

  themes: 'Themes',
  themesBody:
    'Videos, web pages and pictures can be wallpapers. A wallpaper and the components over it are saved as a theme, and themes can rotate at an interval, at each lock or by time period.',
  themesLink: 'Theme library',
  play: 'Play',
  pause: 'Pause',
  lockScreens: {
    waterfall: 'A flowing waterfall with a clock, a cover card and an audio spectrum',
    aurora: 'A moving aurora with a stacked clock and a calendar',
    blossom: 'A branch in blossom that sways, with a clock',
    autumn: 'An autumn forest by a lake, with a clock',
    cliff: 'A cliff under the stars, with a clock behind it',
    dusk: 'Mountains and a lake at dusk, with a clock',
    milky: 'The Milky Way over a valley, with a clock and playback controls',
  },

  components: 'Components',
  componentsBody:
    'Clocks, calendars, media controls, audio spectrums and other components are built in, with adjustable appearance and position. Custom components are written in ALC (HTML/CSS-like syntax).',
  builtIn: 'Built-in components',
  componentDevelopment: 'Component development',
  tiles: {
    flip: 'Flip clock',
    controls: 'Playback controls',
    calendar: 'Calendar',
    analog: 'Analog clock',
    date: 'Date card',
    battery: 'Battery ring',
  },

  editorBody:
    'Make a theme from a picture, a PSD file or a video, with layers, cut-outs, effects, bones and keyframes.',
  editorLink: 'Editor documentation',
  editorPicture: 'A project open in the Editor: layers, stage, timeline and properties',

  install: 'Installation',
  firstTheme: 'Set up your first theme',
  import: 'Importing',
  troubleshooting: 'Troubleshooting',
  projects: 'Editor projects',
  quickStart: 'Write your first component',
  examples: 'Component examples',
  movingLandscape: 'Make a moving landscape wallpaper',

  requirements: ['x64: Windows 10 or Windows 11', 'ARM64: Windows 11'],
  mirror: 'GitCode mirror',
  changelog: 'Changelog',
  license: 'MPL 2.0 + Commons Clause',
  security: 'Security policy',

  downloadPage: {
    title: 'A lock screen that moves',
    description: 'Download the AnimeLogon setup program for Windows 10 and Windows 11.',
    button: 'Download AnimeLogon',
    source: 'Download from',
    requirements: 'System requirements',
    processor: 'Processor',
    system: 'System',
    windows10and11: 'Windows 10, Windows 11',
    signed: 'The setup program is code signed',
    signedBody: 'Windows may still show “Windows protected your PC” for a new release. Select More info › Run anyway.',
    installGuide: 'Installation guide',
    allReleases: 'All releases',
  },
};

export const siteText: Record<Locale, typeof zh> = { zh, en };
