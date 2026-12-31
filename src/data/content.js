export const navItems = [
  { href: '#top', label: 'Home', icon: 'home' },
  { href: '#work', label: 'Work', icon: 'grid' },
  { href: '#about', label: 'About', icon: 'user' },
  { href: '#contact', label: 'Contact', icon: 'mail' },
]

export const header = {
  ctaLabel: '联系我',
  ctaHref: '#contact',
}

export const hero = {
  name: '濮丹骐',
  headlineTop: '你好，我是濮丹骐。',
  headlineRolePrefix: '视频后期',
  headlineRoleSuffix: '内容运营',
  lead:
    '拥有 3 年新媒体全平台运营与内容创作经验，具备全流程视频制作能力，擅长口播、种草测评、宣传片等多风格视频制作。',
  primaryCta: { label: '查看作品', href: '#work' },
  status: '杭州 · 视频后期制作',
  avatarSrc: './media/avatar.png',
  avatarAlt: '濮丹骐',
}

export const showcaseProjects = [
  {
    id: 'promotional-video',
    title: '宣传片',
    poster: './media/posters/promo.jpg',
    video: {
      title: '宣传片',
      src: './media/video/promo.mp4',
      poster: './media/posters/promo.jpg',
      externalUrl:
        'https://fcnhyeijohqk.feishu.cn/docx/NBUhdUzHaon7W4xV6GZcv6zUnnf#share-LocWd8Inuow6iCxVd9ZcLnNnn5g',
    },
  },
  {
    id: 'showreel',
    title: '剪辑作品集',
    poster: './media/posters/showreel.jpg',
    video: {
      title: '剪辑作品集',
      src: './media/video/showreel.mp4',
      poster: './media/posters/showreel.jpg',
      externalUrl:
        'https://fcnhyeijohqk.feishu.cn/docx/NBUhdUzHaon7W4xV6GZcv6zUnnf#share-TGXPdoESqogAJgx36mkcw8EonKd',
    },
  },
  {
    id: 'information-flow',
    title: '信息流视频',
    poster: './media/posters/info-flow.jpg',
    video: {
      title: '信息流视频',
      src: './media/video/info-flow.mp4',
      poster: './media/posters/info-flow.jpg',
      externalUrl:
        'https://fcnhyeijohqk.feishu.cn/docx/NBUhdUzHaon7W4xV6GZcv6zUnnf#share-KZqHd0nUdo0ekNxT7wVcnDwunSc',
    },
  },
  {
    id: 'vlog',
    title: 'Vlog',
    poster: './media/posters/vlog.jpg',
    video: {
      title: 'Vlog',
      src: './media/video/vlog.mp4',
      poster: './media/posters/vlog.jpg',
    },
  },
]

export const about = {
  heading: 'About',
  paragraph: [
    { text: '拥有 ' },
    { text: '3 年新媒体全平台运营与内容创作经验', underline: true },
    {
      text: '，具备全流程视频制作能力，熟练使用各类拍摄设备，精通剪映等剪辑工具，擅长口播、种草测评、宣传片等多风格视频制作。熟悉抖音、小红书等主流平台流量规则与内容逻辑，具备',
    },
    { text: '从 0 到 1 搭建内容矩阵经验', underline: true },
    { text: '。具备优秀的网感与创意能力。' },
  ],
  polaroids: [
    {
      id: 'polaroid-moments',
      caption: 'Small moments, kept close.',
      image: './media/about/danqi-1.jpg',
      alt: '濮丹骐在室外低头看手机',
      rotation: -8,
      layer: 'back',
    },
    {
      id: 'polaroid-light',
      caption: 'Chase the light.',
      image: './media/about/danqi-2.jpg',
      alt: '濮丹骐坐在桌边低头看手机',
      rotation: 7,
      layer: 'front',
    },
  ],
}

export const experience = {
  heading: 'Work Experience',
  items: [
    {
      id: 'hanhai',
      date: '2024/04 — 2026/10',
      role: '视频剪辑/内容运营',
      company: '杭州瀚海光年科技有限公司',
      badgeTone: 'blue',
      bullets: [
        {
          label: '视频全流程制作',
          text: '独立负责抖音、小红书、视频号账号内容输出，承担选题、脚本、拍摄、后期剪辑、封面制作全流程工作。在职期间累计产出原创短视频300+条。',
        },
        {
          label: '运营与内容创作',
          text: '从0-1搭建多平台账号矩阵，拆解同行优质账号内容结构，结合实时热点、用户画像迭代内容风格，有效提升内容留存与传播。在职期间打造单条100w+播放爆款视频，10w+播放短视频30+条、粉丝总量增长2w+。',
        },
        {
          label: '数据复盘与优化',
          text: '定期统计账号数据，分析内容效果（完播率，3秒5秒跳出率，停留时长等），优化剪辑结构、开头钩子、画面节奏，持续提升视频整体数据表现。',
        },
      ],
    },
    {
      id: 'kuyou',
      date: '2023/02 — 2024/03',
      role: '新媒体运营',
      company: '杭州酷优体育发展有限公司',
      badgeTone: 'neutral',
      bullets: [
        {
          label: '运营与内容创作',
          text: '负责公司小红书、抖音、视频号等平台账号运营搭建以及内容输出，在职期间打造单条150w+播放爆款视频，新号实现粉丝数0-4600+增长，老号涨粉3000+，全平台粉丝量达2.5w+。',
        },
        {
          label: '视频全流程制作',
          text: '独立负责多平台账号内容输出，承担选题策划、视频拍摄、后期剪辑等工作。制作内容包括短视频、宣传片、纪录片等，在职期间累计产出原创短视频200+条。',
        },
        {
          label: '公众号运营',
          text: '负责公司公众号推文编写，格式排版以及图片素材拍摄。',
        },
      ],
    },
    {
      id: 'chenggong',
      date: '2020/10 — 2021/09',
      role: '售前工程师',
      company: '浙江成功软件开发有限公司',
      badgeTone: 'green',
      bullets: [
        {
          label: '工作内容',
          text: '负责售前技术文档的编撰与优化，基于方案规划，绘制软件交互原型图，梳理原型对应的功能说明，为研发团队提供开发参考依据，跟进公司各类项目招投标工作，负责投标文件技术标内容的编制、校对、优化与排版。',
        },
      ],
    },
  ],
}

export const caseStudies = {
  heading: 'Selected Works',
  items: [
    {
      id: 'douyin-account',
      platform: '抖音',
      category: '账号运营',
      title: '杭州第三空间',
      summary: '专注电脑避坑与小白科普的抖音账号。',
      stats: [
        { label: '粉丝', value: '1.5万' },
        { label: '获赞', value: '6.6万' },
      ],
      image: './media/works/account-douyin-hangzhou-space.jpg',
      imageAlt: '抖音账号“杭州第三空间”的主页截图，显示粉丝 1.5 万、获赞 6.6 万',
    },
    {
      id: 'douyin-enterprise-account',
      platform: '抖音企业店',
      category: '账号运营',
      title: '杭州瀚海光年科技有限公司企业店',
      summary: '瀚铠官方授权专卖店，主营显卡、整机及内存硬盘。',
      stats: [
        { label: '粉丝', value: '3484' },
        { label: '获赞', value: '1.6万' },
      ],
      image: './media/works/account-douyin-hanhai-enterprise-store.jpg',
      imageAlt:
        '抖音账号“杭州瀚海光年科技有限公司企业店”的主页截图，显示粉丝 3484、获赞 1.6 万',
    },
    {
      id: 'xiaohongshu-account',
      platform: '小红书',
      category: '账号运营',
      title: '杭州第三空间',
      summary: '专注电脑避坑与小白科普的小红书账号。',
      stats: [
        { label: '粉丝', value: '727' },
        { label: '获赞与收藏', value: '1.1万' },
      ],
      image: './media/works/account-xiaohongshu-hangzhou-space.jpg',
      imageAlt: '小红书账号“杭州第三空间”的主页截图，显示粉丝 727、获赞与收藏 1.1 万',
    },
  ],
}

export const skills = {
  heading: 'Skills',
  items: [
    { number: '01', title: '剪映', tone: 'mint' },
    { number: '02', title: 'AxureRP', tone: 'blue' },
    { number: '03', title: 'Davinci', tone: 'violet' },
    { number: '04', title: '3D打印', tone: 'sand' },
  ],
}

export const education = {
  heading: 'Education',
  school: '杭州职业技术大学',
  date: '2018/09 — 2020/06',
}

export const contact = {
  heading: 'Contact',
  copy: '现居杭州，欢迎通过邮件联系。',
  ctaLabel: '发送邮件',
  email: '452338468@qq.com',
  resumeUrl: './media/resume.pdf',
  resumeLabel: '下载 PDF 简历',
  copyright: '© 2026 濮丹骐 · 视频后期制作',
}
