import { Layout } from '../components/layout/Layout';
import { Section } from '../components/common/Section';
import { Button } from '../components/common/Button';
import { companyInfo } from '../data/company';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Meta } from '../components/common/Meta';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('感谢您的留言，我们会尽快与您联系！');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <>
      <Meta
        title="联系我们 - 晶凡硕装饰材料"
        description="欢迎联系晶凡硕装饰材料有限公司，获取专业的装饰材料解决方案。"
        keywords="联系我们,联系方式,咨询,合作"
      />
      <Layout>
        <Section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">联系我们</h1>
              <p className="text-gray-600 text-lg">期待与您合作</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">联系方式</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold">📍</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">地址</h3>
                      <p className="text-gray-600">{companyInfo.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold">📞</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">电话</h3>
                      <p className="text-gray-600">{companyInfo.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold">📧</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">邮箱</h3>
                      <p className="text-gray-600">{companyInfo.email}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <img
                    src="https://picsum.photos/seed/contact/800/500"
                    alt="公司环境"
                    className="rounded-xl shadow-lg"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">在线留言</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">姓名 *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">电话 *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                      placeholder="请输入您的联系电话"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">邮箱</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                      placeholder="请输入您的邮箱地址"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">留言内容 *</label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                      placeholder="请输入您的留言内容"
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    提交留言
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </Section>
      </Layout>
    </>
  );
};