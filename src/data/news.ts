export interface News {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  coverImage: string;
}

export const news: News[] = [
  {
    id: '1',
    title: '我司荣获2024年度建筑装饰材料优秀供应商',
    date: '2024-03-15',
    excerpt: '在刚刚结束的2024年度建筑装饰行业评选中，我司凭借卓越的产品品质和优质的服务，荣获"优秀供应商"称号。',
    content: '在刚刚结束的2024年度建筑装饰行业评选中，我司凭借卓越的产品品质和优质的服务，荣获"优秀供应商"称号。这是对我们多年来在装饰材料领域不懈努力的肯定和认可。',
    coverImage: 'https://picsum.photos/seed/award-excellence/800/600',
  },
  {
    id: '2',
    title: '新品发布：新一代环保 PVC 地板系列',
    date: '2024-02-20',
    excerpt: '我司隆重推出新一代环保 PVC 地板系列，采用最新环保技术，更加健康环保。',
    content: '我司隆重推出新一代环保 PVC 地板系列，采用最新环保技术，更加健康环保。新产品在保持原有优良性能的基础上，进一步提升了环保标准，满足更高的室内空气质量要求。',
    coverImage: 'https://picsum.photos/seed/new-product-launch/800/600',
  },
  {
    id: '3',
    title: '成功签约大型商业综合体项目',
    date: '2024-01-10',
    excerpt: '我司成功签约某大型商业综合体项目，将为项目提供全套地板解决方案。',
    content: '我司成功签约某大型商业综合体项目，将为项目提供全套地板解决方案。该项目总建筑面积达30万平方米，是我市重点商业项目之一。',
    coverImage: 'https://picsum.photos/seed/contract-signing/800/600',
  },
];
