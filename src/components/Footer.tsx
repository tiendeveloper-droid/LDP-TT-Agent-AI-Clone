import { Bot, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-surface-50 pt-20 pb-10 border-t border-surface-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-700 text-white p-2 rounded-xl">
                <Bot className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-surface-950">
                TT Agent AI
              </span>
            </div>
            <p className="text-sm text-surface-500 mb-6 leading-relaxed">
              Biến hội thoại thành doanh thu với AI hiểu catalog, đa kênh và theo dõi usage thời gian thực.
            </p>
            <div className="flex items-center gap-4 text-surface-400">
               <a href="#" className="hover:text-brand-700 transition-colors"><Facebook className="w-5 h-5" /></a>
               <a href="#" className="hover:text-brand-700 transition-colors"><Twitter className="w-5 h-5" /></a>
               <a href="#" className="hover:text-brand-700 transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-surface-900 mb-4">Sản Phẩm</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">Tính năng</a></li>
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">Giải pháp E-commerce</a></li>
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">Bảng giá</a></li>
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">Casestudy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-surface-900 mb-4">Tài Nguyên</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">Tài liệu API</a></li>
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">Hướng dẫn sử dụng</a></li>
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">Trung tâm trợ giúp</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-surface-900 mb-4">Liên Hệ</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">hello@ttmkt.vn</a></li>
              <li><a href="#" className="text-sm text-surface-500 hover:text-brand-700 transition-colors">1900 1234</a></li>
              <li>
                <address className="text-sm text-surface-500 not-italic mt-2 leading-relaxed">
                  Tầng 12, Toà nhà Tech, Phường 15, Quận 10, TP.HCM
                </address>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-surface-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-surface-400">
            &copy; {currentYear} TT Agent AI Clone. Crafted with intention.
          </p>
          <div className="flex items-center gap-4 text-xs text-surface-400">
            <a href="#" className="hover:text-surface-700">Điều khoản dịch vụ</a>
            <a href="#" className="hover:text-surface-700">Chính sách bảo mật</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
