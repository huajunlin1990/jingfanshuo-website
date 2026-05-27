import { Layout } from '../components/layout/Layout';
import { Section } from '../components/common/Section';
import { cases } from '../data/cases';
import { motion } from 'framer-motion';
import { Meta } from '../components/common/Meta';

export const Cases = () => {
  return (
    <>
      <Meta
        title="工程案例 - 晶凡硕装饰材料"
        description="晶凡硕成功案例展示，包括商业空间、办公场所、教育机构等各类项目的装饰材料应用案例。"
        keywords="工程案例,装饰材料案例,装饰工程,成功案例"
      />
      <Layout>
      <Section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">工程案例</h1>
            <p className="text-gray-600 text-lg">精选项目展示</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cases.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full mb-3">
                    {item.type}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-2">{item.location}</p>
                  <p className="text-gray-500 text-sm mb-4">{item.year}</p>
                  <p className="text-gray-600">{item.description}</p>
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
