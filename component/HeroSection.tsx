import Link from "next/link";
import { DM_Serif_Display, Instrument_Sans } from "next/font/google";
import styles from "./HeroSection.module.css";

const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-serif" });

interface Frame {
  src: string;
  alt: string;
  className: string;
}

const frames: Frame[] = [
  { src: "/Frame01.png", alt: "Fresh farm field", className: styles.f1 },
  { src: "/Frame02.png", alt: "Fresh vegetables harvest", className: styles.f2 },
  { src: "/Frame03.png", alt: "Farmer harvesting crops", className: styles.f3 },
  { src: "/Frame04.png", alt: "Fresh fruits from farm", className: styles.f4 },
];

export default function HeroSection() {
  return (
    <div className={`${styles.wrap} ${sans.variable} ${serif.variable}`}>
      <section className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Farm-to-Home Harvest Pre-Order</p>
          <h1>
            Pre-order This Season&apos;s
            <br />
            Harvest, Straight From
            <br />
            the Farmer.
          </h1>
          <p className={styles.sub}>
            Fresh produce, fair price, real traceability. Reserve your harvest before it is picked.
          </p>
          <div className={styles.actions}>
            <Link className={styles.btn} href="/batches">
              Browse Harvests <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.btnAlt} href="/register">
              Sell Your Harvest <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className={styles.info}>
          <div className={`${styles.rule} ${styles.top}`}><i /><b /></div>
          <p>
            Discover seasonal harvests, support local farmers, and get fresh produce delivered
            straight to your doorstep. Reserve your favorite farm-fresh produce before harvest and
            enjoy quality you can trust.
          </p>
          <div className={`${styles.rule} ${styles.bottom}`}><i /><b /></div>
        </div>
        {frames.map((frame) => (
          <div key={frame.src} className={`${styles.frame} ${frame.className}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={frame.src} alt={frame.alt} />
          </div>
        ))}
      </section>
    </div>
  );
}
