import { Layout } from '../components/layout/Layout';
import { Hero } from '../components/home/Hero';
import { ProductCategories } from '../components/home/ProductCategories';
import { CompanyStrength } from '../components/home/CompanyStrength';
import { CaseGallery } from '../components/home/CaseGallery';
import { NewsSection } from '../components/home/NewsSection';
import { Meta } from '../components/common/Meta';

export const Home = () => {
  return (
    <>
      <Meta
        title="深圳市晶凡硕装饰材料有限公司 - 专业装饰材料供应商"
        description="晶凡硕装饰材料专注于PVC塑胶地板、橡胶地板及建筑装饰材料的销售与服务，为客户提供一站式装饰材料解决方案。"
        keywords="塑胶地板,PVC地板,橡胶地板,装饰材料,深圳装饰材料,晶凡硕"
      />
      <Layout>
        <Hero />
        <ProductCategories />
        <CompanyStrength />
        <CaseGallery />
        <NewsSection />
      </Layout>
    </>
  );
};
