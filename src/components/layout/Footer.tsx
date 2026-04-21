import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { EverflowLogo } from '../ui/EverflowLogo';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-400 py-10" id="contact">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-8 border-b border-slate-700">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-3">
              <EverflowLogo className="h-16 w-auto" />
            </div>
            <p className="text-sm leading-relaxed">
              Giải pháp công nghệ chuyển đổi số toàn diện, giúp doanh nghiệp tối ưu vận hành và bứt phá doanh thu.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2 text-sm">
              {[
                { name: 'Trang chủ', href: '#home' },
                { name: 'Về chúng tôi', href: '#about' },
                { name: 'Dịch vụ', href: '#services' },
                { name: 'Dự án', href: '#portfolio' },
                { name: 'Khách hàng', href: '#partners' },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-blue-400 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Liên hệ</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <span>Số 3 Thọ Tháp, Cầu Giấy, Hà Nội</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="tel:0969595475" className="hover:text-blue-400 transition-colors">(+84) 969.595.475</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:info@everflow.vn" className="hover:text-blue-400 transition-colors">info@everflow.vn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Everflow. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Chính sách bảo mật</Link>
            <Link href="#" className="hover:text-white transition-colors">Điều khoản dịch vụ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
