import { DM_Serif_Display, Instrument_Sans } from "next/font/google";
import styles from "./HeroSection.module.css";

const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-serif" });

const demo: string = "data:image/svg+xml," + encodeURIComponent(
 '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice">' +
 '<rect width="300" height="450" fill="#f6c979"/><circle cx="205" cy="120" r="45" fill="#fff0c2"/>' +
 '<path d="M0 230Q90 170 180 225T300 210V450H0Z" fill="#6f8f3a"/>' +
 '<path d="M0 275Q150 235 300 280V450H0Z" fill="#3f6b2a"/>' +
 '<path d="M140 265L-60 450H20ZM150 265L70 450H140ZM160 265L190 450H260ZM170 265L320 450H390Z" fill="#d9a441"/></svg>');

interface Frame {
  src: string;
  alt: string;
  className: string;
}

// Chobi change korte: public folder e chobi rekhe src: "/mango.jpg" din
const frames: Frame[] = [
  { src: "/Frame01.png", alt: "Farm field", className: styles.f1 },
  { src: "/Frame02.png", alt: "Fresh vegetables", className: styles.f2 },
  { src: "/Frame03.png", alt: "Farmer harvesting", className: styles.f3 },
  { src: "/Frame04.png", alt: "Fresh fruits", className: styles.f4 },
];

export default function HeroSection() {
  return (
    <div className={`${styles.wrap} ${sans.variable} ${serif.variable}`}>
      <section className={styles.hero}>
        <h1>
          From Our Fields
          <br />
          to Your Table.
        </h1>
        <a className={styles.btn} href="#">
          Explore All <span aria-hidden="true">→</span>
        </a>
        <div className={styles.info}>
          <div className={`${styles.rule} ${styles.top}`}><i /><b /></div>
          <p>
            Discover seasonal harvests, support local farmers, and get fresh produce delivered
            straight to your doorstep.Reserve your favorite farm-fresh produce before harvest and
            enjoy quality you can trust.
          </p>
          <div className={`${styles.rule} ${styles.bottom}`}><i /><b /></div>
        </div>
        {frames.map((frame, i) => (
          <div key={i} className={`${styles.frame} ${frame.className}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={frame.src} alt={frame.alt} />
          </div>
        ))}
      </section>
    </div>
  );
}