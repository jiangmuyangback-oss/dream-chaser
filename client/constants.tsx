
import { DreamEntry, MoodData, ThemeNode } from './types';

export const MOCK_DREAMS: DreamEntry[] = [
  {
    id: '1',
    date: '2023-10-27',
    title: '漂浮的图书馆',
    content: '我伫立于绝壁之巅，仰望苍穹。那并非凡世的蔚蓝，而是如墨水洇开的靛紫，星群如细碎的钻尘，在不可名状的旋律中缓慢游弋。足底并无实体，唯有翻涌的紫罗兰色云霭...',
    mood: '宁静',
    tags: ['清醒梦', '宇宙'],
    imageUrl: 'https://picsum.photos/seed/dream1/800/600',
    analysis: '这个梦境反映了你对知识的渴望以及在面对未知时的坦然心态。紫色的云霭象征着潜意识的觉醒。',
    questions: [
      { q: '当那抹辉光映入眼帘，内心泛起了怎样的涟漪？', a: '仿佛身处静谧的深海，却能自由呼吸。' },
      { q: '那些流转的星轨，是否在现实中留有残影？', a: '它们让我想起旧书肆里那张泛黄的星图。' }
    ]
  },
  {
    id: '2',
    date: '2023-10-25',
    title: '水面上的城市',
    content: '整座城市都漂浮在翡翠绿的海面上，没有街道，只有透明的桥梁。人们在云层中穿行。',
    mood: '喜悦',
    tags: ['飞行', '未来'],
    imageUrl: 'https://picsum.photos/seed/dream2/800/600'
  }
];

export const MOOD_STATS: MoodData[] = [
  { name: '喜悦', value: 40, color: '#7f19e6' },
  { name: '宁静', value: 30, color: '#818cf8' },
  { name: '惊惧', value: 10, color: '#fb7185' },
  { name: '未名', value: 20, color: '#475569' }
];

export const THEME_NODES: ThemeNode[] = [
  { name: '飞翔', count: 12, color: '#7f19e6' },
  { name: '海洋', count: 8, color: '#6366f1' },
  { name: '森林', count: 10, color: '#10b981' },
  { name: '坠落', count: 5, color: '#f43f5e' }
];
