import { FadeIn } from '../ui/FadeIn';

const services = [
  {
    title: 'Dịch vụ tin nhắn thương hiệu',
    image: '/logos/service-sms-brandname.png',
    description: 'SMS Brandname giúp doanh nghiệp tăng nhận diện thương hiệu.'
  },
  {
    title: 'Dịch vụ tin nhắn quảng cáo mục tiêu',
    image: '/logos/service-sms-target.png',
    description: 'Targeted SMS giúp tiếp cận chính xác khách hàng tiềm năng.'
  },
  {
    title: 'Dịch vụ quảng cáo trên nền tảng super app Myviettel',
    image: '/logos/service-myviettel.png',
    description: 'Tiếp cận hàng triệu người dùng trên Super App MyViettel.'
  },
  {
    title: 'Dịch vụ setup gian hàng trên sàn TMĐT Viettelmall',
    image: '/logos/service-viettelmall.png',
    description: 'Giải pháp bán hàng thương mại điện tử toàn diện trên Viettelmall.'
  }
];

export function ValueAddedServices() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-black text-cyan-600 mb-6 uppercase tracking-tight">
              Các dịch vụ giá trị gia tăng khác
            </h2>
            <p className="text-lg text-slate-600 font-medium">
              Everflow hiện là đối tác chiến lược của tập đoàn viễn thông quân đội Viettel, chúng tôi đang khai thác các dịch vụ giá trị gia tăng của Viettel cung cấp cho các Doanh nghiệp như:
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-xs leading-relaxed">{service.description}</p>
                  </div>
                </div>
                <div className="p-6 flex-grow flex items-center justify-center text-center">
                  <h3 className="font-bold text-slate-800 leading-snug group-hover:text-cyan-600 transition-colors">
                    {service.title}
                  </h3>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
