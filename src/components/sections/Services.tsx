'use client';

import { FadeIn } from '../ui/FadeIn';
import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const serviceGroups = [
  {
    number: '1',
    title: 'Sản phẩm phần trên nền tảng web',
    items: [
      'Thiết kế website Doanh nghiệp',
      'Thiết kế trang thương mại điện tử',
      'Thiết kế phần mềm trên nền tảng web',
      'Thiết kế cổng thông tin điện tử trực tuyến',
    ],
  },
  {
    number: '2',
    title: 'Sản phẩm ứng dụng di động',
    items: [
      'Thiết kế Mobile App trên Android/ ISO',
      'Thiết kế hệ thống webapp',
      'Phát triển phần mềm quản lý trên App mobile',
      'Game',
    ],
  },
  {
    number: '3',
    title: 'Các giải pháp tích hợp',
    items: [
      'Cung cấp giải pháp tích hợp đầu nối giữa các hệ thống phần mềm',
      'Phát triển các giải pháp phần mềm tích hợp với thiết bị phần cứng',
      'Phát triển hệ thống báo cáo, chỉ huy từ xa',
    ],
  },
  {
    number: '4',
    title: 'Cho thuê nhân sự',
    items: [
      'Kĩ sư IT lập trình Java',
      'Kĩ sư IT lập trình Mobile',
      'Kĩ sư IT lập trình PHP',
      'Kĩ sư IT lập trình .Net',
      'Kĩ sư IT lập trình Front – end',
    ],
  },
];

const sectors = [
  { label: 'Giáo dục', image: '/logos/sector-giaoduc.png' },
  { label: 'Viễn Thông', image: '/logos/sector-vienthong.png' },
  { label: 'Y Tế', image: '/logos/sector-yte.png' },
  { label: 'Báo chí - Truyền thông', image: '/logos/sector-baochi.png' },
];

export function Services() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Title */}
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-black text-center text-cyan-500 mb-16 uppercase tracking-tight">
            Dịch vụ phát triển phần mềm
          </h2>
        </FadeIn>

        {/* 2-col numbered grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 mb-16">
          {serviceGroups.map((group) => (
            <FadeIn key={group.number} delay={0.1}>
              <div className="flex gap-4">
                <span className="text-7xl font-black text-cyan-100 leading-none select-none flex-shrink-0">
                  {group.number}
                </span>
                <div>
                  <h3 className="font-black text-gray-800 text-base mb-3">{group.title}</h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Bottom 4 sector photos with lightbox */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sectors.map((sector, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <button
                className="w-full group text-left focus:outline-none"
                onClick={() => setLightbox(sector.image)}
              >
                <div className="rounded-xl overflow-hidden shadow-md aspect-[4/3] mb-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sector.image}
                    alt={sector.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-center text-cyan-600 font-semibold text-sm group-hover:text-cyan-800 transition-colors">
                  {sector.label}
                </p>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox}
              alt="Preview"
              className="w-full h-auto rounded-2xl shadow-2xl max-h-[85vh] object-contain"
            />
            <button
              className="absolute top-3 right-3 bg-white/20 hover:bg-white/40 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold transition-colors backdrop-blur-sm"
              onClick={() => setLightbox(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
