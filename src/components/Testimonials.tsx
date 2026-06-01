import { Quote } from 'lucide-react';
import { motion } from 'motion/react';

const reviews = [
  {
    content: "Từ khi dùng TT Agent, khối lượng công việc của team CSKH giảm 60%. Đặc biệt AI tự chốt đơn vào buổi tối đem lại thêm 15% doanh thu hàng tháng cho shop.",
    author: "Minh Nguyễn",
    role: "Founder, Thời Trang Nam Local Brand",
    initial: "M"
  },
  {
    content: "Tính năng hiểu theo Catalog quá tuyệt vời. Khách chỉ cần gửi ảnh một đôi giày, AI tự động tra cứu xem size đó còn hàng không, giá bao nhiêu. Siêu nhanh!",
    author: "Lan Anh",
    role: "Quản lý Cửa hàng Giày Sneaker",
    initial: "L"
  },
  {
    content: "Cài đặt rất nhanh gọn. Sau 1 tuần, dashboard phân tích giúp chúng tôi biết khách hàng thường từ chối mua vì lý do phí ship, từ đó điều chỉnh lại chính sách.",
    author: "Trung Dũng",
    role: "CEO, Đồ Gia Dụng TechHome",
    initial: "T"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-surface-950 mb-6 tracking-tight">
            Khách hàng nói gì về <br />
            <span className="text-brand-700">TT Agent</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-surface-200 shadow-sm relative"
            >
              <Quote className="w-10 h-10 text-brand-100 absolute top-6 right-6" />
              <p className="text-surface-700 text-sm leading-relaxed mb-8 relative z-10">
                "{review.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-100 border border-surface-200 flex items-center justify-center font-bold text-surface-600 font-display">
                  {review.initial}
                </div>
                <div>
                  <h5 className="font-bold text-surface-900 text-sm">{review.author}</h5>
                  <p className="text-xs text-surface-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
