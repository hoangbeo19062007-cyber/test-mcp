import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';

const services = [
  {
    title: 'Chuyển đổi số',
    desc: 'Tập trung vào các dịch vụ chuyển đổi số cho doanh nghiệp',
    img: '/about-puzzle-1.png',
    bgCard: 'bg-white',
    accent: 'text-blue-600',
  },
  {
    title: 'Giải pháp phần mềm',
    desc: 'Cung cấp các giải pháp phần mềm trong marketing',
    img: '/about-puzzle-2.png',
    bgCard: 'bg-white',
    accent: 'text-blue-600',
  },
  {
    title: 'Tối ưu hiệu quả',
    desc: 'Cung cấp phần mềm chăm sóc khách hàng giúp cho các Doanh nghiệp tối ưu hiệu quả trong kinh doanh',
    img: '/about-puzzle-3.png',
    bgCard: 'bg-white',
    accent: 'text-blue-600',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Text content */}
          <div className="flex flex-col justify-center lg:py-8">
            <FadeIn direction="right">
              <span className="text-blue-500 font-semibold text-sm tracking-widest uppercase mb-3 block">
                Về chúng tôi
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                Công ty cổ phần <br />
                <span className="text-blue-600">Everflow</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-gray-600 leading-relaxed mb-4">
                Everflow là một công ty công nghệ, chuyên cung cấp các dịch vụ phần mềm cho Doanh nghiệp
              </p>
              <p className="text-gray-600 leading-relaxed mb-10">
                Everflow chúng tôi tập trung vào các dịch vụ chuyển đổi số cho doanh nghiệp; cung cấp các giải pháp phần mềm trong marketing và chăm sóc khách hàng giúp cho các Doanh nghiệp tối ưu hiệu quả trong kinh doanh.
              </p>
            </FadeIn>

            <FadeIn delay={0.35}>
              {/* Decorative dashed arrow */}
              <div className="relative flex items-center gap-6 mb-10 select-none pointer-events-none">
                <svg width="200" height="60" viewBox="0 0 200 60" fill="none" className="text-blue-300 opacity-60">
                  <path d="M10 40 Q50 10 90 35 Q130 55 170 20" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" fill="none" />
                  <path d="M162 14 L172 20 L163 27" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 self-start"
              >
                TÌM HIỂU THÊM
                <ArrowRight className="w-5 h-5" />
              </Link>
            </FadeIn>
          </div>

          {/* Right: Stacked service cards */}
          <div className="relative flex flex-col gap-5 lg:pt-4">
            {/* Card 1 & 2 side by side on top */}
            <div className="grid grid-cols-2 gap-5">
              {services.slice(0, 2).map((service, idx) => (
                <FadeIn key={service.title} delay={idx * 0.15}>
                  <div className={`${service.bgCard} rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col`}>
                    <h3 className={`font-bold text-gray-900 text-base mb-2`}>{service.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{service.desc}</p>
                    <div className="h-36 w-full overflow-hidden rounded-xl bg-blue-50 flex items-end justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={service.img}
                        alt={service.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Card 3 full-width on bottom */}
            <FadeIn delay={0.3}>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col md:flex-row gap-5 items-center">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-base mb-2">{services[2].title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{services[2].desc}</p>
                </div>
                <div className="h-44 w-full md:w-52 flex-shrink-0 overflow-hidden rounded-xl bg-blue-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={services[2].img}
                    alt={services[2].title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
