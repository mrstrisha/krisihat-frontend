"use client";

import Image from "next/image";
import { Anton, Poppins } from "next/font/google";
import type { PointerEvent } from "react";
import s from "./Hero.module.css";

const anton = Anton({ subsets: ["latin"], weight: "400" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });

// Sob lekha ekhane change korben
const content = {
  brand: "Pathway Partners",
  site: "www.reallygreatsite.com",
  title: "AGRICULTURE",
  text: "Explore responsible agricultural practices that support healthy crops, productive farmland, and sustainable cultivation.",
  button: "Start Presentation",
};

export default function Hero() {
  // Mouse er sathe pata ar background halka nore
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", String((e.clientX - r.left) / r.width - 0.5));
    e.currentTarget.style.setProperty("--y", String((e.clientY - r.top) / r.height - 0.5));
  };

  return (
    <section className={`${s.hero} ${poppins.className}`} onPointerMove={move}>
      <div className={s.terraces} />
      <div className={s.stage}>
        <header className={s.top}>
          <span>{content.brand}</span>
          <span>{content.site}</span>
        </header>

        <h1 className={`${s.title} ${anton.className}`} aria-label={content.title}>
          {content.title.split("").map((ch, i) => (
            <span key={i} aria-hidden style={{ animationDelay: `${i * 0.06}s` }}>
              {ch}
            </span>
          ))}
        </h1>

        <div className={s.field}>
          <Image src="/field.jpg" alt="Sunset e bhutta khet" fill sizes="(max-width: 700px) 90vw, 32vw" />
        </div>

        <p className={s.text}>{content.text}</p>

        <div className={s.plant}>
          <div className={s.sway}>
            <Image src="/plant.png" alt="" width={500} height={370} priority unoptimized />
          </div>
        </div>

        <button type="button" className={s.button}>
          {content.button}
          <span aria-hidden>➤</span>
        </button>
      </div>
    </section>
  );
}