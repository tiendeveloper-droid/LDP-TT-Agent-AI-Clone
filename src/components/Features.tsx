import { Bot, Layers, LineChart, MessageSquareCode, PackageSearch, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: <PackageSearch className="w-6 h-6" />,
    title: 'Hiểu Sâu Catalog Sản Phẩm',
    description: 'AI đọc và hiểu thuộc tính, giá cả, tồn kho từ catalog của bạn (CSV, API) để tư vấn chính xác như một nhân viên bán hàng lâu năm.',
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: 'Đồng Bộ Đa Kênh',
    description: 'Kết nối mượt mà từ Facebook Messenger, Zalo, đến Website Live Chat. Quản lý tất cả luồng hội thoại trong một màn hình duy nhất.',
  },
  {
    icon: <MessageSquareCode className="w-6 h-6" />,
    title: 'Tự Động Chốt Đơn',
    description: 'Dẫn dắt khách hàng từ lúc hỏi giá đến bước thanh toán hoàn toàn tự động dựa trên kịch bản chốt sale thông minh.',
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: 'Học Kháng Lỗi (Self-learning)',
    description: 'AI Agent liên tục phân tích các câu trả lời bị khách chê hoặc không hài lòng để tự động điều chỉnh cho những lần sau.',
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: 'Dashboard Theo Dõi Usage',
    description: 'Báo cáo chi tiết về tỷ lệ chuyển đổi, doanh thu ước tính từ AI, và chi phí usage mỗi ngày với biểu đồ sinh động.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Triển Khai Trong 5 Phút',
    description: 'Không cần biết code. Chỉ cần upload danh sách sản phẩm, thiết lập vài thông số cơ bản và bật Agent là có thể bán hàng.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-surface-950 mb-6 tracking-tight">
            Nền tảng Agent thiết kế riêng cho <br />
            <span className="text-brand-700">Tăng Trưởng Doanh Thu</span>
          </h2>
          <p className="text-lg text-surface-600 leading-relaxed">
            Chúng tôi không chỉ là chatbot thông thường. TT Agent là một trợ lý bán hàng thực thụ, có khả năng suy luận, tra cứu tồn kho và dẫn dắt khách hàng tới quyết định mua.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-surface-50 border border-surface-200 hover:border-brand-200 hover:bg-brand-50/50 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-center text-surface-700 group-hover:text-brand-700 group-hover:bg-brand-50 group-hover:border-brand-200 transition-colors mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold font-display text-surface-900 mb-3">{feature.title}</h3>
              <p className="text-surface-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
