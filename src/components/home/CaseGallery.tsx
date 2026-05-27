import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cases } from '../../data/cases';

export const CaseGallery = () => {
  const displayCases = cases.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">工程案例</h2>
          <p className="text-gray-600 text-lg">精选项目展示</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayCases.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group"
            >
              <Link to="/cases">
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
                  <p className="text-gray-500 text-sm">{item.year}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/cases" className="inline-block px-8 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 rounded-lg font-medium">
            查看更多案例
          </Link>
        </div>
      </div>
    </section>
  );
};
