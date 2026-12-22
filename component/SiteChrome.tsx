import Navbar from './Navbar';
import Footer from './Footer';

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#18210f]">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
