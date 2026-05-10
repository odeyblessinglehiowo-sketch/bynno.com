"use client";

import { useState } from "react";
import LessonsCarouselSection from "@/components/LessonsCarouselSection";
import TradingSection from "@/components/TradingSection";
import BonusResourcesSection from "@/components/BonusResourcesSection";
import FAQSection from "@/components/FAQSection";
import FooterSection from "@/components/FooterSection";

const YOUTUBE_URL = "https://www.youtube.com/@UseBynno";
const VIDEO_SRC = "/videos/bbb.mp4";

export default function Home() {
  const [active, setActive] = useState("Home");
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const navItems = ["Home", "Guides", "Trading", "Games", "Community"];

  return (
  <>
    <main className="relative h-[685px] overflow-hidden bg-[#BC0107] text-white">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/47 via-[#BC0107]/100 to-[#E6040B]/20" />

      <div className="relative z-10">
        <nav className="flex h-[66px] w-full items-center justify-between px-[45px]">
          <div className="flex items-center">
            <img
              src="/images/logo.png"
              alt="bynno"
              className="mr-[34px] h-[40px] w-auto"
            />

            <div className="flex items-center gap-[20px]">
  {navItems.map((item) => {
    const isActive = active === item;

    return (
      <button
        key={item}
        onClick={() => setActive(item)}
        className={`group relative pb-[4px] text-[14px] font-extrabold transition-all duration-200 ${
          isActive
            ? "text-white/45 hover:-translate-y-[1px] hover:text-white/70"
            : "text-white/100 hover:-translate-y-[1px] hover:text-white"
        }`}
      >
        {item}
        <span
          className={`absolute left-0 -bottom-[2px] h-[2px] w-full origin-left bg-white transition-transform duration-200 ${
            isActive ? "scale-x-0" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />
      </button>
    );
  })}
</div>
</div>

          <div className="flex items-center gap-[30px]">
            <button className="group relative text-[16.8px] text-white/90 transition-all duration-200 hover:-translate-y-[1px] hover:text-white">
  Log In
  <span className="absolute left-0 -bottom-[4px] h-[2px] w-full origin-left scale-x-0 bg-white transition-transform duration-200 group-hover:scale-x-100" />
</button>
<button className="rounded-[8px] border border-[#F40009] bg-white px-4.5 py-1 text-[16.8px] font-bold text-[#F40009] shadow-[0_0_0_0_rgba(244,0,9,0)] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#FFF5F5] hover:shadow-[0_0_0_3px_rgba(244,0,9,0.14)]">
  Join for Free
</button>
          </div>
        </nav>
      </div>
   

      {/* HERO CONTENT */}
{/* HERO CONTENT */}
<section className="relative mx-auto mt-[70px] h-[410px] max-w-[1200px] px-2">
  <div className="relative h-full w-full">
    {/* LEFT SIDE */}
    <div className="absolute left-0 top-0 max-w-[593px]">
      <h1 className="text-[60px] font-bold leading-[120%] tracking-[-0.42px] text-[#FFFFFF]">
        Understand Crypto Finally!
      </h1>

      <p className="mt-9 text-[23px] font-semibold leading-[120%] text-[#FFFFFF]">
        A clear, structured course that makes sense of it all.
      </p>

      <div className="mt-[95px] flex flex-col items-start gap-1">
  <div className="flex h-[32px] w-[48px] items-center justify-center rounded-[20px]  bg-white/20 px-[12px] py-[4px] backdrop-blur-sm">
    <img
      src="/images/certificate.png"
      alt="certificate"
      className="h-[24px] w-[24px]"
    />
  </div>

  <p className="text-[24px] font-extrabold leading-[120%] tracking-[-0.05px] text-[#FFFFFF]">
    Certificate Included
  </p>
</div>
</div>

    {/* PRICE BLOB IMAGE */}
    <div className="absolute left-[200px] top-[290px] h-[112px] w-[465px]">
      <img
        src="/images/price-blob.png"
        alt="price blob"
        className="h-full w-full object-contain"
      />
    </div>

    {/* RIGHT SIDE CARD */}
<div className="absolute right-5 top-[-35px] z-20 h-[465px] w-[445px] rounded-[16px] border border-white/[0.25] bg-white/[0.09] p-[28px] shadow-[3_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-[100px] overflow-hidden">
  <div className="absolute inset-0 bg-white/[-0.00] pointer-events-none" />
  <div className="relative z-20">      
    {/* ITEM 1 */}
      <div className="flex gap-[2px] border-b border-white/20 pb-6"> 
      <img src="/images/check.png" 
      alt="check" 
      className="w-[38px] h-[30px] mt-[-7px]" /> 
      <p className="text-[23px] leading-[120%] tracking-[-0.05px] font-semibold max-w-[338px]"> 
        Downloadable guides with step-by-step examples 
        </p> 
        </div>

      {/* ITEM 2 */}
      <div className="flex gap-[2px] border-b border-white/20 py-6">
        <img
          src="/images/check.png"
          alt="check"
          className="h-[30px] w-[38px] shrink-0 mt-[-10px]"
        />
        <p className="text-[16px] font-semibold leading-[120%] tracking-[-0.05px] text-[#FFFFFF]">
          Weekly live sessions on Saturdays
        </p>
      </div>

      {/* ITEM 3 */}
      <div className="flex gap-[2px] border-b border-white/20 py-6">
        <img
          src="/images/check.png"
          alt="check"
          className="h-[30px] w-[38px] shrink-0 mt-[-10px]"
        />
        <p className="max-w-[338px] text-[16px] font-semibold leading-[120%] tracking-[-0.05px] text-[#FFFFFF]">
          Answer fun quizzes and collect points everytime you pass
        </p>
      </div>

      {/* ITEM 4 */}
      <div className="flex gap-[2px] py-6">
        <img
          src="/images/check.png"
          alt="check"
          className="h-[30px] w-[38px] shrink-0 mt-[-10px]"
        />
        <p className="max-w-[338px] text-[16px] font-semibold leading-[120%] tracking-[-0.05px] text-[#FFFFFF]">
          Certificate given on passing all weekly quizzes
        </p>
      </div>

      {/* BUTTON */}
      <button className="mt-8 flex h-[42px] w-full items-center justify-center gap-2 rounded-[8px] bg-gradient-to-r from-black to-[#200203] text-[16.8px] font-semibold text-white transition-all duration-200 hover:scale-[1.01] hover:animate-[shake_0.3s_ease-in-out]">
  Join 1000+ Learners Now →
</button>
    </div>
  </div>
</div>

      </section>

     {/* BIG B BACKGROUND */}
<img
  src="/images/b-bg.png"
  alt=""
  className="pointer-events-none absolute right-[-38px] top-[-118px] z-0 h-[850.11px] w-[565px] opacity-[0.6]"
/>
    </main>

    {/* LESSON CARDS SECTION */}
<section className="bg-[#FFFFFF] px-[40px] py-[60px]">
  <div className="mx-auto flex max-w-[1645px] gap-[16px]">
    
    {/* CARD 1 */}
    <div className="h-[194px] w-[380px] rounded-[15px] bg-[#0F1114] p-[28px]">
      <h3 className="text-[23px] font-bold leading-[140%] tracking-[-0.06px] text-white">
        Starter lessons
        <br />
        - Week 1
      </h3>

      <p className="mt-[10px] text-[17px] font-semibold leading-[140%] text-white/70">
        Foundations.
        <br />
        Buying, sending, & storing your crypto safely
      </p>
    </div>

    {/* CARD 2 */}
    <div className="h-[194px] w-[380px] rounded-[15px] bg-[#0F1114] p-[28px]">
      <h3 className="text-[23px] font-bold leading-[140%] tracking-[-0.06px] text-white">
        Intermediate Lessons
        <br />
        - Week 2
      </h3>

      <p className="mt-[10px] text-[18px] font-semibold leading-[140%] text-white/70">
        Mechanics.
        <br />
        Wallets, CEX vs DEX, spotting rugpulls, etc
      </p>
    </div>

    {/* CARD 3 */}
    <div className="h-[194px] w-[380px] rounded-[15px] bg-[#0F1114] p-[28px]">
      <h3 className="text-[23px] font-bold leading-[140%] tracking-[-0.06px] text-white">
        Advanced Lessons
        <br />
        - Week 3
      </h3>

      <p className="mt-[10px] text-[18px] font-semibold leading-[140%] text-white/70">
        See the backend.
        <br />
        Gas, tokenomics, swaps, bridges — all in plain English
      </p>
    </div>

    {/* CARD 4 */}
    <div className="h-[194px] w-[380px] rounded-[15px] bg-[#0F1114] p-[28px]">
      <h3 className="text-[23px] font-bold leading-[140%] tracking-[-0.06px] text-white">
        Crypto Trading
        <br />
        - Week 4
      </h3>

      <p className="mt-[10px] text-[18px] font-semibold leading-[140%] text-white/70">
        Trade like the top 10%.
        <br />
        Learn profit strategies for bull & bear markets
      </p>
    </div>

  </div>
</section>

<section className="bg-[#FEE0E0]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-[64px] px-[70px] py-[63px]">
        <div className="w-[642px] shrink-0">
          <h2 className="text-[45px] font-bold leading-[120%] tracking-[-0.07px] text-[#0F1114]">
            Videos Make It Fun
          </h2>

          <p className="mt-[38px] max-w-[642px] text-[20px] font-semibold leading-[120%] tracking-[0px] text-[#0F1114]">
            Watch animated, easy-to-understand explainers
            <br />
            on Bynno YouTube Channel
          </p>

   <div className="mt-[44px] flex items-center gap-[20px]">
  <a
    href={YOUTUBE_URL}
    target="_blank"
    rel="noreferrer"
    className="inline-flex h-[50px] w-[273px] items-center justify-center gap-3 rounded-[11.2px] bg-[#F40009] px-[22.4px] py-[11.2px] text-[19.6px] font-semibold leading-[28px] tracking-[0.2px] text-white transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_0_0_4px_rgba(244,0,9,0.16),0_12px_28px_rgba(244,0,9,0.35)]"
  >
    <span>See Bynno Channel</span>

    <img
      src="/images/arrow1.png"
      alt="arrow"
      className="h-[28px] w-[28px] object-contain"
    />
  </a>

  <img
    src="/images/youtube.png"
    alt="YouTube"
    className="h-[42px] w-[100px] object-contain"
  />
</div>
</div>

        <button
          type="button"
          onClick={() => setIsVideoOpen(true)}
          className="group relative w-[616px] shrink-0 overflow-hidden rounded-[15px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:-translate-y-[1px]"
        >
          <img
            src="/images/video-thumb.png"
            alt="Crypto video preview"
            className="h-[316px] w-full object-cover"
          />
          <span className="absolute inset-0 bg-black/5" />
        </button>
      </div>

      {isVideoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="w-full max-w-[960px] overflow-hidden rounded-[24px] bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={VIDEO_SRC}
              controls
              autoPlay
              className="aspect-video w-full bg-black"
            />
          </div>
        </div>
      )}
    </section>
<LessonsCarouselSection />
<TradingSection />
<BonusResourcesSection />
<FAQSection />
<FooterSection />
  </>
);
}
