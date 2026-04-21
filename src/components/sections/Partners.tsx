'use client';

import { SectionHeading } from '../ui/SectionHeading';
import { FadeIn } from '../ui/FadeIn';

const partners = [
  { name: 'VOV',       logo: '/logos/vov-logo.jpg' },
  { name: 'Metfone',   logo: '/logos/metfone.png' },
  { name: 'Hung Phat', logo: '/logos/hungphat.png' },
  { name: 'Hapro',     logo: '/logos/hapro.png' },
  { name: 'Bitel',     logo: '/logos/bitel.svg' },
  { name: 'FPT',       logo: '/logos/fpt.svg' },
  { name: 'Finakey',   logo: '/logos/finakey.png' },
  { name: 'Unitel',    logo: '/logos/unitel.png' },
  { name: 'Viettel',   logo: '/logos/viettel.png' },
  { name: 'Vingroup',  logo: '/logos/vingroup.png' },
];

export function Partners() {
  return (
    <section id="partners" className="py-20 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          title="Khách hàng tiêu biểu"
          subtitle="Những doanh nghiệp hàng đầu đã tin tưởng và đồng hành cùng Everflow."
        />

        {/* Partners Grid */}
        <FadeIn delay={0.2}>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 md:gap-12 items-center justify-items-center mb-24">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center p-4 transition-all duration-300 hover:scale-110 cursor-pointer grayscale hover:grayscale-0 opacity-80 hover:opacity-100 bg-white rounded-xl shadow-sm border border-gray-50 hover:shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo}
                  alt={`Logo ${partner.name}`}
                  className="h-10 md:h-12 w-auto max-w-[120px] object-contain"
                  onError={(e) => {
                    const img = e.currentTarget;
                    img.style.display = 'none';
                    const span = img.nextElementSibling as HTMLElement | null;
                    if (span) {
                      span.style.display = 'block';
                    }
                  }}
                />
                <span className="hidden font-bold text-gray-500 text-sm">{partner.name}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Marketing Automation Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn direction="right">
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-100/50 rounded-3xl blur-2xl group-hover:bg-blue-200/50 transition-colors"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/marketing-automation.png"
                alt="Marketing Automation Illustration"
                className="relative z-10 w-full h-auto rounded-2xl shadow-xl border border-white"
              />
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.3}>
            <div className="flex flex-col gap-6">
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                Xây dựng hệ thống kinh doanh <br />
                <span className="text-blue-600">online tự động</span>
              </h3>
              
              <div className="space-y-4">
                <p className="text-gray-600 text-lg leading-relaxed font-medium">
                  Với kinh nghiệm phát triển hệ thống nền tảng tự động hóa Marketing và chăm sóc khách hàng, đội ngũ của Everflow nắm vững các quy trình setup hệ thống kinh doanh online, các chiến dịch, kịch bản để thu hút khách hàng tiềm năng và chăm sóc tốt tệp khách hàng trung thành.
                </p>
                <p className="text-gray-500 text-base leading-relaxed border-l-4 border-blue-200 pl-4 italic">
                  Từ đó Everflow cung cấp tới các doanh nghiệp đang chuyển đổi mô hình từ kinh doanh truyền thống lên kinh doanh online dịch vụ setup hệ thống kinh doanh tự động hóa.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Tự động hóa Marketing
                </div>
                <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Setup Online Business
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
