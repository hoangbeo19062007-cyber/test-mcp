import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { About } from '@/components/sections/About';
import { Portfolio } from '@/components/sections/Portfolio';
import { CustomerService } from '@/components/sections/CustomerService';
import { ProjectTable } from '@/components/sections/ProjectTable';
import { MarketingAutomation } from '@/components/sections/MarketingAutomation';
import { Partners } from '@/components/sections/Partners';
import { FloatingSocialBar } from '@/components/ui/FloatingSocialBar';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <MarketingAutomation />
        <Portfolio />
        <ProjectTable />
        <Partners />
        <CustomerService />
      </main>
      <Footer />
      <FloatingSocialBar />
    </div>
  );
}
