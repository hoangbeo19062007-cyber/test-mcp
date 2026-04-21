'use client';

import { useState, useRef } from 'react';
import { FadeIn } from '../ui/FadeIn';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const tabProjects = [
  // --- TRANG 1 ---
  {
    id: 'mua-ban-xe',
    title: 'Mua bán xe',
    details: 'Nền tảng giao dịch ô tô trực tuyến chuyên nghiệp (OtoViet).',
    partner: 'OtoViet',
    technologies: ['React, Node.js, PostgreSQL'],
    mainImage: '/logos/project-bellcare.png', 
  },
  {
    id: 'my-unitel',
    title: 'My Unitel',
    details: 'Super App chăm sóc khách hàng cho thị trường Lào.',
    partner: 'Unitel Laos',
    technologies: ['Native Mobile, Microservices'],
    mainImage: '/logos/Ảnh màn hình 2026-04-21 lúc 19.13.42.png',
  },
  {
    id: 'business-wisser',
    title: 'Business Wisser',
    details: 'Giải pháp quản trị doanh nghiệp thông minh.',
    partner: 'Wisser Group',
    technologies: ['Java, Spring Boot, Angular'],
    mainImage: '/logos/Ảnh màn hình 2026-04-21 lúc 19.14.42.png', // Đã sửa theo yêu cầu
  },
  {
    id: 'oneclicktogo',
    title: 'Oneclicktogo website',
    details: 'Website đặt vé và tour du lịch trực tuyến.',
    partner: 'Oneclicktogo',
    technologies: ['Next.js, Tailwind CSS'],
    mainImage: '/logos/Ảnh màn hình 2026-04-21 lúc 19.15.03.png', // Đã sửa theo yêu cầu
  },
  {
    id: 'mbccs-billing',
    title: 'Dự án mBCCS Mobile Billing and customer care system',
    details: 'Hệ thống tính cước di động và chăm sóc khách hàng v2.',
    partner: 'Viettel Telecom',
    technologies: ['Java, Oracle, Redis'],
    mainImage: '/logos/project-thpt.png', // Đã sửa theo yêu cầu
  },
  {
    id: 'mg-land',
    title: 'Project MG Land',
    details: 'Hệ thống giao dịch và quản lý bất động sản.',
    partner: 'MG Land Group',
    technologies: ['PHP, Laravel, MySQL'],
    mainImage: '/logos/Ảnh màn hình 2026-04-21 lúc 19.14.27.png', // Đã sửa theo yêu cầu
  },
  {
    id: 'bellcare',
    title: 'Ứng dụng chăm sóc Sức Khỏe BellCare',
    details: 'Giải pháp chăm sóc sức khỏe toàn diện 24/7.',
    partner: 'BellCare Việt Nam',
    technologies: ['Flutter, Firebase'],
    mainImage: '/logos/Ảnh màn hình 2026-04-21 lúc 19.14.58.png',
  },
  {
    id: 'thpt-exam',
    title: 'Hệ thống luyện thi THPT',
    details: 'Nền tảng ôn thi trực tuyến cho học sinh.',
    partner: 'Đối tác giáo dục',
    technologies: ['Java, React, MySQL'],
    mainImage: '/logos/Ảnh màn hình 2026-04-21 lúc 19.15.41.png', // Đã sửa theo yêu cầu
  },

  // --- TRANG 2 ---
  {
    id: 'viettel-brand',
    title: 'Viettel',
    details: 'Chiến lược thương hiệu và nội dung số cho Tập đoàn Viettel.',
    partner: 'Viettel Group',
    technologies: ['Digital Strategy, Branding'],
    mainImage: '/logos/project-viettel-global.png', 
  },
  {
    id: 'api-camid',
    title: 'API Camid',
    details: 'Hệ thống API tích hợp cho ứng dụng giải trí CamID.',
    partner: 'Metfone',
    technologies: ['Node.js, Microservices'],
    mainImage: '/logos/project-myunitel.png',
  },
  {
    id: 'tracking-system',
    title: 'Tracking',
    details: 'Hệ thống theo dõi và giám sát thời gian thực.',
    partner: 'Logistics Partner',
    technologies: ['GPS, React Native'],
    mainImage: '/logos/project-oneclicktogo.png',
  },
  {
    id: 'mdealer',
    title: 'mDealer',
    details: 'Ứng dụng quản lý kênh phân phối và điểm bán.',
    partner: 'Metfone',
    technologies: ['Java, Android'],
    mainImage: '/logos/project-mbccs.png',
  },
  {
    id: 'vov-web',
    title: 'Báo điện tử VOV',
    details: 'Trang thông tin điện tử của Đài Tiếng nói Việt Nam.',
    partner: 'VOV',
    technologies: ['PHP, CMS, Elasticsearch'],
    mainImage: '/logos/project-muabanxe.png',
  },
  {
    id: 'vov-app',
    title: 'Ứng dụng đọc báo VOV',
    details: 'Mobile app đọc báo và nghe radio trực tuyến VOV.',
    partner: 'VOV',
    technologies: ['React Native, Streaming'],
    mainImage: '/logos/project-businesswisser.png',
  },
  {
    id: 'gboc-project',
    title: 'Dự án GBOC',
    details: 'Trung tâm điều hành kinh doanh toàn cầu.',
    partner: 'Viettel Global',
    technologies: ['BI Dashboard, Big Data'],
    mainImage: '/logos/Ảnh màn hình 2026-04-21 lúc 20.38.03.png',
  },
  {
    id: 'viettel-global-portal',
    title: 'Dự án Viettel Global Portal',
    details: 'Cổng thông tin tổng thể Viettel Toàn cầu.',
    partner: 'Viettel Global',
    technologies: ['PHP, Laravel, Oracle'],
    mainImage: '/logos/project-mgland.png',
  },
];

export function Portfolio() {
  const [activeProject, setActiveProject] = useState(tabProjects[0]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-white overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-black text-center text-gray-900 mb-16">
            Một số dự án tiêu biểu
          </h2>
        </FadeIn>

        {/* Projects Slider */}
        <div className="relative max-w-6xl mx-auto mb-20 group">
          <button 
            onClick={scrollLeft}
            className="absolute -left-12 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-full w-10 h-10 flex items-center justify-center text-cyan-600 hover:bg-cyan-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 border border-gray-100"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-4 py-4 no-scrollbar scroll-smooth px-4"
          >
            {tabProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => setActiveProject(project)}
                className={`flex-shrink-0 w-64 p-6 rounded-xl text-center transition-all duration-300 flex flex-col items-center justify-center min-h-[100px] shadow-sm border
                  ${activeProject.id === project.id 
                    ? 'bg-cyan-500 text-white border-cyan-500 shadow-xl scale-105 z-10' 
                    : 'bg-white text-gray-700 border-gray-100 hover:border-cyan-400 hover:text-cyan-600'}`}
              >
                <span className="font-bold text-base leading-tight mb-1">{project.title}</span>
                <span className="text-[10px] uppercase tracking-widest opacity-60">Xem dự án</span>
              </button>
            ))}
          </div>

          <button 
            onClick={scrollRight}
            className="absolute -right-12 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-full w-10 h-10 flex items-center justify-center text-cyan-600 hover:bg-cyan-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 border border-gray-100"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Project Detail View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden max-w-7xl mx-auto"
          >
            <div className="flex flex-col lg:flex-row">
              {/* Left: Project Image */}
              <div className="w-full lg:w-1/2 p-8 md:p-12 flex items-center justify-center bg-gray-50">
                <div className="relative z-10 w-full rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                  <img 
                    src={activeProject.mainImage} 
                    alt={activeProject.title} 
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* Right: Project Details */}
              <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
                 <div className="mb-10">
                    <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                      {activeProject.title}
                    </h3>
                    <div className="w-20 h-1.5 bg-cyan-500 mb-8 rounded-full"></div>
                    <p className="text-gray-600 leading-relaxed text-xl font-medium">
                      {activeProject.details}
                    </p>
                 </div>

                 <div className="space-y-8">
                    <div className="flex items-start gap-6 group/item">
                      <div className="w-12 h-12 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover/item:bg-cyan-600 group-hover/item:text-white transition-colors">
                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                         </svg>
                      </div>
                      <div>
                         <span className="text-sm font-bold text-cyan-600 uppercase tracking-widest block mb-1">Đối tác</span>
                         <span className="text-gray-900 font-black text-xl">{activeProject.partner}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-6 group/item">
                      <div className="w-12 h-12 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover/item:bg-cyan-600 group-hover/item:text-white transition-colors">
                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                         </svg>
                      </div>
                      <div>
                         <span className="text-sm font-bold text-cyan-600 uppercase tracking-widest block mb-1">Công nghệ</span>
                         <div className="text-gray-900 font-black text-xl">
                            {activeProject.technologies?.join(', ')}
                         </div>
                      </div>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}
