'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';

const slogans = [
  {
    title: "Công nghệ là để phục vụ đời sống chứ không phải cái gì đó thần thánh",
    desc: "Chúng tôi tập trung vào các dịch vụ chuyển đổi số cho doanh nghiệp; cung cấp các giải pháp phần mềm trong marketing và chăm sóc khách hàng giúp cho các Doanh nghiệp tối ưu hiệu quả trong kinh doanh."
  },
  {
    title: "Everflow là một công ty công nghệ chuyên nghiệp",
    desc: "Chúng tôi cung cấp các giải pháp công nghệ tiên tiến, xây dựng phần mềm, ứng dụng di động và hệ thống quản trị giúp doanh nghiệp tối ưu hóa quy trình và bứt phá doanh thu."
  }
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slogans.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slogans.length - 1 : prev - 1));
  };

  // Auto-slide every 8 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative pt-40 pb-56 lg:pt-56 lg:pb-72 overflow-hidden" style={{ backgroundColor: '#33D1E1' }}>
      {/* Moving Clouds Decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="cloud-1 absolute top-[20%] -left-64 w-96 h-24 bg-white/10 blur-3xl rounded-full animate-float-slow" />
        <div className="cloud-2 absolute top-[40%] -right-32 w-80 h-20 bg-white/20 blur-2xl rounded-full animate-float-normal" />
        <div className="cloud-3 absolute top-[10%] left-[30%] w-64 h-16 bg-white/15 blur-2xl rounded-full animate-float-fast" />
      </div>

      {/* Wave Background */}
      <div className="absolute bottom-0 left-0 w-full leading-[0] z-20">
        <svg viewBox="0 0 1440 320" className="w-full h-auto">
          <path 
            fill="#ffffff" 
            fillOpacity="1" 
            d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,202.7C960,224,1056,224,1152,197.3C1248,171,1344,117,1392,90.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-30">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          
          {/* Slogan Slider */}
          <div className="relative w-full group">
            {/* Arrows */}
            <button 
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/30 text-white transition-all hidden md:flex items-center justify-center -translate-x-12 opacity-0 group-hover:opacity-100 group-hover:-translate-x-6"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/30 text-white transition-all hidden md:flex items-center justify-center translate-x-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-6"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="min-h-[200px] md:min-h-[250px] flex flex-col items-center justify-center">
              <FadeIn key={currentSlide}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-8 tracking-tighter drop-shadow-lg">
                  {slogans[currentSlide].title}
                </h1>
                <p className="text-lg md:text-xl text-white/95 mb-12 leading-relaxed max-w-3xl mx-auto font-medium">
                  {slogans[currentSlide].desc}
                </p>
              </FadeIn>
            </div>
          </div>

          <FadeIn delay={0.4}>
            <div className="flex flex-wrap items-center justify-center gap-6 mb-20">
              <a
                href="#contact"
                className="bg-cyan-700 hover:bg-cyan-800 text-white px-10 py-4 rounded-full font-black text-lg transition-all shadow-xl hover:-translate-y-1 uppercase tracking-wider"
              >
                Liên hệ ngay
              </a>
              <a
                href="#about"
                className="bg-transparent hover:bg-white/10 text-white border-2 border-white px-10 py-4 rounded-full font-black text-lg transition-all backdrop-blur-sm uppercase tracking-wider"
              >
                Tìm hiểu thêm
              </a>
            </div>
          </FadeIn>

          {/* Bottom Illustration with Minimal Decoration */}
          <div className="relative w-full max-w-4xl mx-auto -mb-48 md:-mb-64">
            <FadeIn delay={0.6} direction="up">
              <div className="relative">
                {/* Developer Image */}
                <img
                  src="/hero-developer.png"
                  alt="Developer Illustration"
                  className="w-full h-auto max-w-3xl mx-auto drop-shadow-2xl relative z-10"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translateX(0) translateY(0); }
          50% { transform: translateX(100vw) translateY(20px); }
        }
        @keyframes float-normal {
          0%, 100% { transform: translateX(100vw) translateY(0); }
          50% { transform: translateX(0) translateY(-30px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateX(50vw) translateY(0); }
          50% { transform: translateX(-20vw) translateY(40px); }
        }
        .animate-float-slow { animation: float-slow 30s linear infinite; }
        .animate-float-normal { animation: float-normal 25s linear infinite; }
        .animate-float-fast { animation: float-fast 20s linear infinite; }
      `}</style>
    </section>
  );
}
