import { ArrowRight, MessageSquare, ShoppingBag, Sparkles, Zap, Bot } from 'lucide-react';

import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background visual element */}
      <div className="absolute inset-x-0 top-0 h-[800px] -z-10 bg-gradient-to-b from-brand-100/50 to-transparent opacity-60"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>Thế hệ AI Agent thông minh mới</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-5xl md:text-7xl tracking-[-0.02em] text-surface-950 mb-6 leading-[1.1]"
          >
            Biến mọi cuộc hội thoại <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-700 to-brand-500">
              thành doanh thu.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-surface-800 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Giải pháp AI Agent toàn diện cho thương mại điện tử và bán lẻ. Tự động trả lời, hiểu sâu catalog sản phẩm, chốt đơn đa kênh và theo dõi hiệu suất theo thời gian thực.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-surface-950 hover:bg-surface-800 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Trải nghiệm Demo
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-surface-900 bg-white border border-surface-200 hover:border-surface-300 hover:bg-surface-100 rounded-full transition-all shadow-sm"
            >
              Tư vấn miễn phí
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Mockup Area */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-20 max-w-5xl mx-auto px-4 sm:px-6 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-surface-50 to-transparent z-10 bottom-0 h-40"></div>
        <div className="bg-white rounded-2xl md:rounded-[2rem] border border-surface-200 shadow-2xl overflow-hidden shadow-brand-900/5 ring-1 ring-surface-950/5">
          <div className="flex h-12 bg-surface-100 border-b border-surface-200 items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-brand-400"></div>
            </div>
            <div className="mx-auto bg-white text-surface-500 text-xs font-medium px-4 py-1.5 rounded-md border border-surface-200 shadow-sm flex items-center justify-center w-64">
              agent.ttmkt.vn
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 h-[400px]">
            <div className="hidden md:block col-span-1 border-r border-surface-200 bg-surface-50 p-6">
              <div className="flex items-center gap-3 mb-8">
                 <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-700">
                    <MessageSquare className="w-4 h-4" />
                 </div>
                 <span className="font-semibold text-surface-900">Live Chat Hội Thoại</span>
              </div>
              <div className="space-y-4">
                 {[1, 2, 3].map((i) => (
                   <div key={i} className={`p-3 rounded-xl border ${i === 1 ? 'border-brand-200 bg-white ring-1 ring-brand-100' : 'border-transparent hover:bg-surface-100'} cursor-pointer transition-colors`}>
                     <div className="flex justify-between items-center mb-1">
                       <span className="font-medium text-sm text-surface-900 text-truncate">Khách hàng {i}</span>
                       <span className="text-[10px] text-surface-500">10:0{i}</span>
                     </div>
                     <p className="text-xs text-surface-500 line-clamp-1">Tư vấn giúp mình mẫu áo thun mới nhé.</p>
                   </div>
                 ))}
              </div>
            </div>
            <div className="col-span-1 md:col-span-2 bg-white flex flex-col p-6 relative">
              <div className="flex-1 space-y-4 overflow-hidden mb-4">
                 <div className="flex gap-3">
                   <div className="w-8 h-8 rounded-full bg-surface-200 flex-shrink-0"></div>
                   <div className="bg-surface-100 px-4 py-2.5 rounded-2xl rounded-tl-none max-w-[80%] text-sm text-surface-900 shadow-sm border border-surface-200/50">
                     Mình cần tìm váy dự tiệc màu đỏ, size M. Shop có không ạ?
                   </div>
                 </div>
                 <div className="flex gap-3 flex-row-reverse">
                   <div className="w-8 h-8 rounded-full bg-brand-700 flex-shrink-0 flex items-center justify-center text-white">
                      <Bot className="w-4 h-4" />
                   </div>
                   <div className="bg-brand-50 px-4 py-2.5 rounded-2xl rounded-tr-none max-w-[80%] text-sm text-brand-900 shadow-sm border border-brand-100">
                     Dạ shop hiện đang có **3 mẫu váy dự tiệc màu đỏ** vừa về hàng hôm nay. Bạn tham khảo mẫu "Váy Đỏ Maxi Trễ Vai" này nhé ạ, bên mình có sẵn size M. <br/><br/>
                     <div className="mt-2 bg-white rounded-lg p-2 flex gap-3 border border-brand-200 items-center">
                        <div className="w-12 h-12 bg-surface-200 rounded object-cover flex items-center justify-center text-surface-400">
                           <ShoppingBag className="w-5 h-5"/>
                        </div>
                        <div>
                           <div className="font-semibold text-xs">Váy Đỏ Maxi Trễ Vai</div>
                           <div className="text-brand-700 font-bold text-xs">450.000đ</div>
                        </div>
                     </div>
                   </div>
                 </div>
                 <div className="flex gap-3 flex-row-reverse">
                   <div className="w-8 h-8 rounded-full bg-brand-700 flex-shrink-0 flex flex-col items-center justify-center text-white">
                      <Bot className="w-4 h-4" />
                   </div>
                    <div className="bg-brand-50 px-4 py-2.5 rounded-2xl rounded-tr-none max-w-[80%] text-sm text-brand-900 shadow-sm border border-brand-100">
                     Bạn có muốn thêm sản phẩm này vào giỏ hàng hoặc xem thêm mẫu khác không ạ? 😊
                   </div>
                 </div>
              </div>
              
              <div className="mt-auto flex items-center gap-2">
                <div className="flex-1 bg-surface-50 border border-surface-200 rounded-full px-4 py-2.5 text-sm text-surface-400">
                  Đang khởi tạo câu trả lời với AI...
                </div>
                <div className="w-10 h-10 rounded-full bg-surface-900 text-white flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
