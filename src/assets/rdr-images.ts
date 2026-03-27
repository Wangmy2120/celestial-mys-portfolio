// Red Dead Redemption 相关图片资源
// 这些是占位图片链接，实际使用时可以替换为真实图片

export const RDR_IMAGES = {
  // 亚瑟·摩根图片
  arthurMorgan: [
    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 西部风景
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 山脉
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 荒野
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 雪山
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 日落
  ],
  
  // 荒野大镖客主题图片
  redDeadTheme: [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 西部荒野
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 沙漠
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 山脉
    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 草原
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // 峡谷
  ],
  
  // 默认项目图片
  defaultProjectImages: [
    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  ],
  
  // 获取随机图片
  getRandomArthurImage: () => {
    const images = RDR_IMAGES.arthurMorgan;
    return images[Math.floor(Math.random() * images.length)];
  },
  
  getRandomThemeImage: () => {
    const images = RDR_IMAGES.redDeadTheme;
    return images[Math.floor(Math.random() * images.length)];
  },
  
  getRandomProjectImage: () => {
    const images = RDR_IMAGES.defaultProjectImages;
    return images[Math.floor(Math.random() * images.length)];
  }
};

  // 默认项目数据（带RDR主题）
export const DEFAULT_RDR_PROJECTS = [
  {
    id: 'rdr1',
    title: '范德林德帮的救赎',
    description: '在1899年的美国西部，作为一名亡命之徒，带领帮派在文明与荒野之间寻找生存之道。面对法律的追捕和内部的矛盾，做出影响命运的关键抉择。',
    startDate: '1899-01-01',
    endDate: '1907-12-31',
    role: '帮派核心成员',
    responsibilities: [
      '策划并执行帮派任务，管理营地资源，处理内外关系'
    ],
    technologies: ['左轮手枪', '步枪', '弓箭', '马术', '生存技能', '谈判技巧'],
    imageUrl: RDR_IMAGES.getRandomArthurImage(),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 'rdr2',
    title: '西部荒野探索',
    description: '深入探索美国西部的广袤荒野，从雪山到沙漠，从草原到沼泽，记录这片土地上发生的每一个故事，见证一个时代的终结。',
    startDate: '1899-03-15',
    endDate: '1907-11-30',
    role: '荒野探险家',
    responsibilities: [
      '探索未知区域，绘制地图，记录当地文化与生态'
    ],
    technologies: ['地图绘制', '动物追踪', '野外生存', '摄影技术', '语言沟通'],
    imageUrl: RDR_IMAGES.getRandomThemeImage(),
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02')
  },
  {
    id: 'rdr3',
    title: '黑水镇银行抢劫',
    description: '策划并执行了黑水镇银行的大规模抢劫行动，虽然行动最终失败，但成为了范德林德帮命运的转折点，展现了西部亡命之徒的勇气与悲剧。',
    startDate: '1899-05-20',
    endDate: '1899-05-20',
    role: '行动策划者',
    responsibilities: [
      '策划抢劫行动，协调团队分工，处理突发情况'
    ],
    technologies: ['战术规划', '团队协作', '危机处理', '武器使用', '快速决策'],
    imageUrl: RDR_IMAGES.getRandomProjectImage(),
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03')
  }
];