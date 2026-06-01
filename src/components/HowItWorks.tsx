import { ArrowRight, Database, DownloadCloud, Sparkles, Bot } from 'lucide-react';
import { motion } from 'motion/react';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-surface-950 text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 tracking-tight">
                Vận hành đơn giản, <br />
                <span className="text-brand-400">Hiệu quả tối đa.</span>
              </h2>
              <p className="text-surface-300 text-lg mb-10 leading-relaxed">
                Quên đi những hệ thống phức tạp và hàng tháng trời setup. TT Agent thiết kế để bạn có thể bắt đầu tăng doanh thu ngay trong ngày đầu tiên.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface-800 border border-surface-700 flex items-center justify-center flex-shrink-0 text-brand-400 font-bold font-display text-xl">
                    1
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 font-display">Tải lên dữ liệu Catalog</h4>
                    <p className="text-surface-400 text-sm">Upload file Excel danh sách sản phẩm hoặc kết nối trực tiếp API website của bạn (Shopify, WooCommerce, Haravan).</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface-800 border border-surface-700 flex items-center justify-center flex-shrink-0 text-brand-400 font-bold font-display text-xl">
                    2
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 font-display">Tuỳ chỉnh "Tính cách" AI</h4>
                    <p className="text-surface-400 text-sm">Xác định giọng văn (thân thiện, vui vẻ, hay chuyên nghiệp) và thiết lập kịch bản từ chối, chính sách đổi trả.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-600 shadow-[0_0_20px_rgba(34,197,94,0.4)] flex items-center justify-center flex-shrink-0 text-white font-bold font-display text-xl">
                    3
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 font-display text-white">Kết nối đa kênh & Chạy</h4>
                    <p className="text-surface-300 text-sm">Cấp quyền Facebook Fanpage hoặc Zalo OA chỉ bằng 1 click. AI sẽ lập tức tiếp quản và tối ưu hội thoại.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-surface-900 border border-surface-800 p-8 rounded-3xl relative"
            >
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-500 rounded-2xl blur-xl opacity-20"></div>
              
              <div className="bg-surface-950 border border-surface-800 rounded-xl p-4 flex gap-4 items-center mb-6">
                 <div className="w-10 h-10 rounded bg-surface-800 flex items-center justify-center text-surface-400">
                    <Database className="w-5 h-5" />
                 </div>
                 <div className="flex-1">
                    <div className="h-2 w-24 bg-surface-700 rounded mb-2"></div>
                    <div className="h-2 w-32 bg-surface-800 rounded"></div>
                 </div>
                 <span className="text-xs text-brand-400 font-medium px-2 py-1 bg-brand-900/30 rounded border border-brand-800/50">Đã đồng bộ</span>
              </div>
              
              <div className="flex flex-col gap-3">
                 <div className="flex gap-3 items-end">
                    <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center">
                       <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-surface-800 px-4 py-3 rounded-2xl rounded-bl-none text-sm text-surface-300 max-w-[85%] border border-surface-700">
                       Dữ liệu 4,200 sản phẩm đã được huấn luyện xong. Bạn muốn tôi thử tư vấn nghiệm không?
                    </div>
                 </div>
                 
                 <div className="bg-surface-800/50 p-4 rounded-xl border border-surface-700 max-w-[85%] ml-11 border-dashed mt-2">
                    <div className="flex justify-between items-center mb-3">
                       <span className="text-xs text-surface-400 font-medium">Bản dùng thử (Mô phỏng tư vấn)</span>
                       <Sparkles className="w-3 h-3 text-brand-400" />
                    </div>
                    <div className="flex gap-2">
                       <input 
                         type="text" 
                         disabled 
                         value="Tìm áo khoác nam mùa đông giá dưới 1 triệu..." 
                         className="flex-1 bg-surface-950 border border-surface-800 rounded-lg px-3 py-2 text-xs text-surface-500"
                       />
                       <button className="bg-brand-600 text-white rounded-lg px-3 py-2 flex items-center justify-center">
                          <ArrowRight className="w-3 h-3" />
                       </button>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
