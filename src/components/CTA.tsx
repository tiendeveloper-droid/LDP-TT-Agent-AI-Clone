import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function CTA() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-brand-900 rounded-[2.5rem] overflow-hidden relative"
        >
          {/* Abstract pattern */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-800 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 opacity-50 z-0"></div>
          
          <div className="relative z-10 px-6 py-20 md:py-24 text-center max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 tracking-tight leading-tight">
              Sẵn sàng biến hội thoại <br className="hidden md:block" /> 
              thành doanh thu?
            </h2>
            <p className="text-brand-100/80 text-lg md:text-xl mb-10 max-w-2xl px-4">
              Dùng thử miễn phí ngay hôm nay. Không cần thẻ tín dụng. Cài đặt đơn giản trong 5 phút.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center px-4">
              <a
                href="#signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-brand-900 bg-white hover:bg-surface-100 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                Tạo tài khoản miễn phí
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-transparent border border-white/20 hover:bg-white/10 rounded-full transition-all"
              >
                Đặt lịch Demo
              </a>
            </div>
            <p className="text-brand-200 text-sm mt-8">
              Hỗ trợ kỹ thuật 24/7. Hủy bất cứ lúc nào.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
