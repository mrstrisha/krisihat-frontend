import SiteChrome from '@/component/SiteChrome';
import HeroSection from '@/component/HeroSection';
import HomeSections from '@/component/HomeSections';

export default function Home() {
  return (
    <SiteChrome>
      <main>
        <HeroSection />
        <HomeSections />
      </main>
    </SiteChrome>
  );
}
