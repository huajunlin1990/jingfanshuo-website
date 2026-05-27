export interface Product {
  id: string;
  name: string;
  category: 'vinyl-floor' | 'rubber' | 'decoration';
  images: string[];
  description: string;
  specifications: {
    material: string;
    thickness: string;
    color: string;
  };
}

export const products: Product[] = [
  {
    id: '1',
    name: 'PVC 卷材地板',
    category: 'vinyl-floor',
    images: [
      'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: '高品质 PVC 卷材地板，适用于商业办公、医院、学校等公共场所。',
    specifications: {
      material: '聚氯乙烯',
      thickness: '2.0mm',
      color: '多色可选',
    },
  },
  {
    id: '2',
    name: 'PVC 片材地板',
    category: 'vinyl-floor',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: '仿木纹理 PVC 片材地板，安装便捷，美观耐用。',
    specifications: {
      material: '聚氯乙烯',
      thickness: '3.0mm',
      color: '木纹系列',
    },
  },
  {
    id: '3',
    name: '橡胶地板',
    category: 'rubber',
    images: [
      'https://images.pexels.com/photos/4219862/pexels-photo-4219862.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: '防滑耐磨橡胶地板，适用于健身房、运动场馆等场所。',
    specifications: {
      material: '天然橡胶',
      thickness: '5.0mm',
      color: '多色可选',
    },
  },
  {
    id: '4',
    name: '橡胶地砖',
    category: 'rubber',
    images: [
      'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: '安全环保橡胶地砖，适用于幼儿园、游乐场等儿童活动场所。',
    specifications: {
      material: '环保橡胶',
      thickness: '25mm',
      color: '多彩系列',
    },
  },
  {
    id: '5',
    name: '装饰墙板',
    category: 'decoration',
    images: [
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: '精美装饰墙板，提升空间品质，多种风格可选。',
    specifications: {
      material: '复合材料',
      thickness: '8mm',
      color: '多色可选',
    },
  },
  {
    id: '6',
    name: '踢脚线',
    category: 'decoration',
    images: [
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: '精致踢脚线，完美收边，与地板配套使用。',
    specifications: {
      material: 'PVC/铝合金',
      thickness: '定制',
      color: '多色可选',
    },
  },
];
