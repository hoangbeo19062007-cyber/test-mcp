'use client';

import { Phone, Users, MessageCircle, Mail, ShieldCheck, Headphones, Heart } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { FadeIn } from '../ui/FadeIn';

const services = [
  {
    title: 'Quản trị Fanpage',
    desc: 'Xây dựng nội dung chuyên nghiệp, quản lý tương tác và phản hồi khách hàng 24/7.',
    icon: Users,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    title: 'Tổng đài Hotline',
    desc: 'Giải pháp tổng đài IP hiện đại, ghi âm cuộc gọi và quản lý chất lượng phục vụ.',
    icon: Phone,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    title: 'Zalo Official Account',
    desc: 'Tối ưu hóa kênh Zalo OA, gửi tin nhắn chăm sóc khách hàng tự động (ZNS).',
    icon: MessageCircle,
    color: 'text-sky-600',
    bg: 'bg-sky-50',
  },
  {
    title: 'Email Marketing',
    desc: 'Chiến dịch email cá nhân hóa, nuôi dưỡng tệp khách hàng tiềm năng hiệu quả.',
    icon: Mail,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
];

const features = [
  { icon: ShieldCheck, text: 'Bảo mật thông tin khách hàng tuyệt đối' },
  { icon: Headphones, text: 'Hỗ trợ kỹ thuật 24/7 nhanh chóng' },
  { icon: Heart, text: 'Tận tâm phục vụ vì sự hài lòng của khách hàng' },
];

export function CustomerService() {
  return (
    <section id="customer-service" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="Dịch vụ chăm sóc khách hàng"
          subtitle="Chúng tôi không chỉ cung cấp phần mềm, mà còn đồng hành cùng doanh nghiệp trong việc thấu hiểu và phục vụ khách hàng."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <FadeIn key={service.title} delay={index * 0.1}>
                <div className="group p-8 rounded-3xl border border-gray-100 bg-white hover:border-blue-200 hover:shadow-xl transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-20 pt-10 border-t border-gray-100 flex flex-wrap justify-center gap-8 md:gap-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <FadeIn key={index} delay={0.4 + index * 0.1} direction="up">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-gray-700 font-medium text-sm">{feature.text}</span>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
      
      {/* Background decorations */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10 opacity-60"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-50 rounded-full blur-3xl -z-10 opacity-60"></div>
    </section>
  );
}
