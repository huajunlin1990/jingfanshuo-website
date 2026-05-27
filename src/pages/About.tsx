import { Layout } from '../components/layout/Layout';
import { Section } from '../components/common/Section';
import { companyInfo } from '../data/company';
import { motion } from 'framer-motion';
import { Meta } from '../components/common/Meta';

export const About = () => {
  return (
    <>
      <Meta
        title="关于我们 - 晶凡硕装饰材料"
        description="了解晶凡硕装饰材料有限公司，专业的PVC塑胶地板、橡胶地板及建筑装饰材料供应商。"
        keywords="关于我们,公司介绍,晶凡硕,装饰材料供应商"
      />
      <Layout>
      <Section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">关于我们</h1>
            <p className="text-gray-600 text-lg">了解晶凡硕</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://picsum.photos/seed/about/1200/800"
                alt="公司介绍"
                className="rounded-xl shadow-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{companyInfo.name}</h2>
              <p className="text-gray-600 mb-4">{companyInfo.description}</p>
              <p className="text-gray-600 mb-6">
                我们致力于为客户提供高品质的装饰材料和专业的服务，多年来在行业内建立了良好的声誉。
                公司拥有专业的技术团队和完善的售后服务体系，为客户提供从咨询、设计到安装、维护的全套解决方案。
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-light-gray p-6 rounded-xl text-center">
                  <div className="text-3xl font-bold text-primary">{companyInfo.foundedYear}</div>
                  <div className="text-gray-600">成立年份</div>
                </div>
                <div className="bg-light-gray p-6 rounded-xl text-center">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-gray-600">成功项目</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>
    </Layout>
    </>
  );
};
