'use client';

import { FadeIn } from '../ui/FadeIn';

const projectData = [
  {
    stt: 1,
    project: 'VOV.VN',
    client: 'Đài tiếng nói Việt Nam',
    desc: 'Xây dựng hệ thống tòa soạn báo điện tử vov.vn',
    tech: 'PHP, Drupal, Postgres, Elasticsearch, Openshift',
  },
  {
    stt: 2,
    project: 'Ứng dụng đọc báo vov',
    client: 'Đài tiếng nói Việt Nam',
    desc: 'Ứng dụng đọc báo vov',
    tech: 'Kotlin, Swift',
  },
  {
    stt: 3,
    project: 'Viettel.vn',
    client: 'Viettel',
    desc: 'Cổng thông tin điện tử viettel.vn',
    tech: 'PHP, Laravel, Redis, VueJS',
  },
  {
    stt: 4,
    project: 'Phần mềm quản lý tài sản',
    client: 'Đài tiếng nói Việt Nam',
    desc: 'Phần mềm quản lý tài sản',
    tech: 'PHP, Laravel, Redis, VueJS',
  },
  {
    stt: 5,
    project: 'Pay metfone',
    client: 'Metfone',
    desc: 'Cổng thanh toán metfone',
    tech: 'Java, Spring MVC',
  },
  {
    stt: 6,
    project: 'mBCCS',
    client: 'Metfone',
    desc: 'Mobile app',
    tech: 'Android, Object C',
  },
  {
    stt: 7,
    project: 'mDealer',
    client: 'Metfone',
    desc: 'Mobile app',
    tech: 'Android, Swift',
  },
  {
    stt: 8,
    project: 'myMetfone',
    client: 'Metfone',
    desc: 'Mobile app, CMS',
    tech: 'Android, Swift, PHP, Angularjs',
  },
  {
    stt: 9,
    project: 'mStation',
    client: 'Metfone',
    desc: 'Mobile app',
    tech: 'Android, Swift',
  },
  {
    stt: 10,
    project: 'MiBitel',
    client: 'Metfone',
    desc: 'Mobile app',
    tech: 'Swift',
  },
];

export function ProjectTable() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 text-center max-w-4xl mx-auto">
          <p className="text-gray-600 text-lg leading-relaxed font-medium">
            EVERFLOW là đối tác chiến lược của 10 trong số top 100 doanh nghiệp Viễn thông lớn nhất toàn cầu: 
            <span className="text-blue-600 font-bold"> Viettel, Halotel, Unitel, Metfone, Natcom, Bitel, Telemor, Mytel, Nexttel, Lumitel.</span>
          </p>
          <p className="text-gray-600 text-lg leading-relaxed font-medium mt-2">
            Ngoài ra chúng tôi cũng là đối tác của các tập đoàn lớn: 
            <span className="text-blue-600 font-bold"> Range Rover Viet Nam, Vin group, lazada..</span>
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">Dự án mới nhất</h2>
          <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
        </div>

        <FadeIn>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full border-collapse bg-white text-left text-sm text-gray-700">
              <thead>
                <tr className="bg-cyan-500 text-white font-bold uppercase text-xs tracking-wider">
                  <th className="px-4 py-4 border border-cyan-600 text-center">STT</th>
                  <th className="px-6 py-4 border border-cyan-600">DỰ ÁN</th>
                  <th className="px-6 py-4 border border-cyan-600">KHÁCH HÀNG</th>
                  <th className="px-6 py-4 border border-cyan-600">MÔ TẢ</th>
                  <th className="px-6 py-4 border border-cyan-600">CÔNG NGHỆ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {projectData.map((item) => (
                  <tr key={item.stt} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 border border-gray-200 font-medium text-center">{item.stt}</td>
                    <td className="px-6 py-4 border border-gray-200 font-bold text-gray-900">{item.project}</td>
                    <td className="px-6 py-4 border border-gray-200">{item.client}</td>
                    <td className="px-6 py-4 border border-gray-200">{item.desc}</td>
                    <td className="px-6 py-4 border border-gray-200 font-medium text-blue-700">{item.tech}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
