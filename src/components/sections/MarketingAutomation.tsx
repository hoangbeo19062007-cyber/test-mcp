import { MessageCircle, Zap, Radio, HeartHandshake, ArrowDown } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { FadeIn } from '../ui/FadeIn';

const flowSteps = [
  {
    icon: MessageCircle,
    title: 'Tương tác',
    desc: 'Thu hút và ghi nhận hành vi người dùng đa nền tảng.',
    color: 'bg-blue-100 text-blue-600',
    border: 'border-blue-200',
  },
  {
    icon: Zap,
    title: 'Chuyển đổi',
    desc: 'Tự động phân loại và kích hoạt kịch bản bán hàng.',
    color: 'bg-orange-100 text-orange-600',
    border: 'border-orange-200',
  },
  {
    icon: Radio,
    title: 'Kênh giao tiếp',
    desc: 'Đồng bộ gửi tin qua SMS, Zalo ZNS, Email, Messenger.',
    color: 'bg-green-100 text-green-600',
    border: 'border-green-200',
  },
  {
    icon: HeartHandshake,
    title: 'Chăm sóc khách hàng',
    desc: 'Nuôi dưỡng tệp khách hàng tự động, tăng tỷ lệ quay lại.',
    color: 'bg-purple-100 text-purple-600',
    border: 'border-purple-200',
  },
];

export function MarketingAutomation() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent opacity-50 hidden lg:block -z-10"></div>

      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="Quy Trình Marketing Automation"
          subtitle="Hệ thống tự động hóa Marketing & Sales giúp doanh nghiệp tối ưu nguồn lực và bứt phá doanh thu."
        />

        <div className="relative mt-16 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flowSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative">
                  <FadeIn delay={index * 0.15} className="h-full">
                    <div className={`bg-white rounded-2xl p-8 h-full border ${step.border} shadow-lg hover:-translate-y-2 transition-transform duration-300 relative z-10 flex flex-col items-center text-center`}>
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${step.color} shadow-inner`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-white border border-gray-100 rounded-full flex items-center justify-center text-sm font-bold text-gray-400 shadow-sm">
                        0{index + 1}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </FadeIn>

                  {/* Connector Arrow for Mobile */}
                  {index < flowSteps.length - 1 && (
                    <div className="lg:hidden flex justify-center py-4 text-gray-300">
                      <ArrowDown className="w-6 h-6 animate-bounce" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Connectors for Desktop */}
          <div className="hidden lg:flex absolute top-1/2 left-[12.5%] right-[12.5%] -translate-y-1/2 justify-between px-16 z-0 pointer-events-none">
            <div className="h-0.5 w-full bg-gradient-to-r from-blue-200 to-orange-200 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-orange-400"></div>
            </div>
            <div className="h-0.5 w-full bg-gradient-to-r from-orange-200 to-green-200 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-green-400"></div>
            </div>
            <div className="h-0.5 w-full bg-gradient-to-r from-green-200 to-purple-200 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-400"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
