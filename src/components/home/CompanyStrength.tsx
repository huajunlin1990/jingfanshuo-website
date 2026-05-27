import { motion } from 'framer-motion';
import { Calendar, Briefcase, Users, Globe } from 'lucide-react';

const strengths = [
  {
    icon: Calendar,
    title: '发展历程',
    description: '2018年成立，多年行业经验',
    number: '6+',
    suffix: '年',
    image: 'https://picsum.photos/seed/company-history/400/300',
  },
  {
    icon: Briefcase,
    title: '工程案例',
    description: '成功完成数百个项目',
    number: '500+',
    suffix: '项目',
    image: 'https://picsum.photos/seed/project-cases/400/300',
  },
  {
    icon: Users,
    title: '技术团队',
    description: '专业的技术服务团队',
    number: '30+',
    suffix: '人',
    image: 'https://koss.iyong.com/swift/v1/iyong_public/iyong_4198606748111104/file/20240619/1718783954076054402.jpg',
  },
  {
    icon: Globe,
    title: '服务网络',
    description: '服务覆盖全国各地',
    number: '20+',
    suffix: '省市',
    image: 'https://picsum.photos/seed/service-network/400/300',
  },
];

export const CompanyStrength = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">企业实力</h2>
          <p className="text-gray-600 text-lg">专业、可靠、值得信赖</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {strengths.map((strength, index) => {
            const Icon = strength.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center p-6 bg-light-gray rounded-xl"
              >
                <div className="h-48 mb-4 rounded-lg overflow-hidden">
                  <img src={strength.image} alt={strength.title} className="w-full h-full object-cover" />
                </div>
                <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-bold text-primary mb-2">
                  {strength.number}
                  <span className="text-lg text-gray-600">{strength.suffix}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{strength.title}</h3>
                <p className="text-gray-600">{strength.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
