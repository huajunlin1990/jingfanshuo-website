import { Link } from 'react-router-dom';
import { companyInfo } from '../../data/company';

export const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">晶凡硕</h3>
            <p className="text-gray-300 mb-4">{companyInfo.description}</p>
            <p className="text-gray-300">{companyInfo.address}</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  首页
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-white transition-colors">
                  产品中心
                </Link>
              </li>
              <li>
                <Link to="/cases" className="text-gray-300 hover:text-white transition-colors">
                  工程案例
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">联系方式</h4>
            <ul className="space-y-2 text-gray-300">
              <li>电话：{companyInfo.phone}</li>
              <li>邮箱：{companyInfo.email}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} {companyInfo.name} 版权所有</p>
        </div>
      </div>
    </footer>
  );
};
