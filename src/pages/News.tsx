import { Layout } from '../components/layout/Layout';
import { Section } from '../components/common/Section';
import { news } from '../data/news';
import { motion } from 'framer-motion';
import { Meta } from '../components/common/Meta';

export const News = () => {
  return (
    <>
      <Meta
        title="行业动态 - 晶凡硕装饰材料"
        description="晶凡硕行业动态，涵盖装饰材料行业资讯、公司新闻、产品更新等内容。"
        keywords="行业动态,公司新闻,装饰材料资讯,行业资讯"
      />
      <Layout>
      <Section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">行业动态</h1>
            <p className="text-gray-600 text-lg">公司新闻与行业资讯</p>
          </div>

          <div className="space-y-8">
            {news.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3 h-64 md:h-auto">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="md:w-2/3 p-8">
                    <p className="text-gray-500 text-sm mb-3">{item.date}</p>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                    <p className="text-gray-600">{item.excerpt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </Layout>
    </>
  );
};
