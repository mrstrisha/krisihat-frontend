import Hero from '@/component/Hero';
import Navbar from '../component/Navbar';
import HeroSection from '@/component/HeroSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-white">
   
    <Navbar />
    {/* <Hero></Hero> */}
    <HeroSection></HeroSection>
    </main>
  );
}
  


