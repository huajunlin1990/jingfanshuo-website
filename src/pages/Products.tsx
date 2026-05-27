import { Layout } from '../components/layout/Layout';
import { Section } from '../components/common/Section';
import { products } from '../data/products';
import { motion } from 'framer-motion';
import { Meta } from '../components/common/Meta';

export const Products = () => {
  return (
    <>
      <Meta
        title="产品中心 - 晶凡硕装饰材料"
        description="晶凡硕产品中心提供高品质PVC塑胶地板、橡胶地板及建筑装饰材料，专业的装饰材料解决方案提供商。"
        keywords="塑胶地板,PVC地板,橡胶地板,装饰材料,产品中心"
      />
      <Layout>
        <Section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">产品中心</h1>
            <p className="text-gray-600 text-lg">专业的装饰材料解决方案</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full mb-3">
                    {product.category === 'vinyl-floor' ? 'PVC塑胶地板' : product.category === 'rubber' ? '橡胶地板' : '装饰配套'}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="border-t pt-4">
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <span className="text-gray-500">材质</span>
                        <p className="text-gray-900 font-medium">{product.specifications.material}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">厚度</span>
                        <p className="text-gray-900 font-medium">{product.specifications.thickness}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">颜色</span>
                        <p className="text-gray-900 font-medium">{product.specifications.color}</p>
                      </div>
                    </div>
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
