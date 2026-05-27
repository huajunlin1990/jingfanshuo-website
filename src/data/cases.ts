export interface Case {
  id: string;
  title: string;
  type: string;
  images: string[];
  description: string;
  location: string;
  year: string;
  products: string[];
}

export const cases: Case[] = [
  {
    id: '1',
    title: '深圳某五星级酒店大堂',
    type: '酒店',
    images: [
      'https://picsum.photos/seed/luxury-hotel-lobby/1200/800',
    ],
    description: '为深圳某五星级酒店提供了完整的地板解决方案，包括大堂、客房、餐厅等区域。',
    location: '深圳市南山区',
    year: '2023',
    products: ['1', '2'],
  },
  {
    id: '2',
    title: '大型购物中心',
    type: '商业',
    images: [
      'https://picsum.photos/seed/shopping-mall/1200/800',
    ],
    description: '为大型商业综合体提供了高耐磨、易清洁的 PVC 地板材料。',
    location: '深圳市福田区',
    year: '2022',
    products: ['1'],
  },
  {
    id: '3',
    title: '国际学校教学楼',
    type: '教育',
    images: [
      'https://picsum.photos/seed/international-school/1200/800',
    ],
    description: '为国际学校提供了环保、防滑的安全地板，保障师生健康。',
    location: '深圳市宝安区',
    year: '2023',
    products: ['2', '4'],
  },
  {
    id: '4',
    title: '综合医院大楼',
    type: '医疗',
    images: [
      'https://picsum.photos/seed/hospital-building/1200/800',
    ],
    description: '为医院提供了抗菌、易清洁的专业医疗地板。',
    location: '深圳市罗湖区',
    year: '2022',
    products: ['1'],
  },
  {
    id: '5',
    title: '健身会所',
    type: '健身',
    images: [
      'https://picsum.photos/seed/fitness-center/1200/800',
    ],
    description: '为高端健身会所提供了高弹性、耐磨的橡胶地板。',
    location: '深圳市南山区',
    year: '2023',
    products: ['3'],
  },
  {
    id: '6',
    title: '科技公司总部',
    type: '办公',
    images: [
      'https://picsum.photos/seed/tech-company-headquarters/1200/800',
    ],
    description: '为科技公司总部提供了现代、舒适的办公空间地板解决方案。',
    location: '深圳市南山区',
    year: '2024',
    products: ['1', '5'],
  },
];
