import React from "react";

type TradingItem = {
  lines: string[];
  rowClass: string;
  textClass: string;
  multiline?: boolean;
};

const tradingItems: TradingItem[] = [
  {
    lines: ["Fundamentals of trading"],
    rowClass: "h-[44.8px] w-[572.4px] rounded-[28px]",
    textClass: "text-[22.4px] font-semibold max-w-[264.6px] h-[27px]",
  },
  {
    lines: ["Picking the coins to trade"],
    rowClass: "h-[44.8px] w-[572.4px] rounded-[28px]", 
    textClass: "text-[22.4px] font-semibold max-w-[276px] h-[27px]",
  },
  {
    lines: ["Making money in bull and bear markets"],
    rowClass: "h-[44.8px] w-[572.4px] rounded-[28px]",
    textClass: "text-[22.4px] font-semibold max-w-[523px] h-[27px]",
  },
  {
    lines: [
      "Free mentorship: Ask questions and get",
      "answers from real-life profitable traders",
    ],
    rowClass: "min-h-[70px] w-[572.4px] rounded-[28px]",
    textClass: "text-[22.4px] font-semibold max-w-[494px] h-[54px]",
    multiline: true,
  },
  {
    lines: [
      "Lessons from the world’s first professional",
      "trader - Jesse Livermore",
    ],
    rowClass: "min-h-[70px] w-[572.4px] rounded-[28px]",
    textClass: "text-[22.4px] font-semibold max-w-[494px] h-[54px]",
    multiline: true,
  },
];

function TradingItemRow({ lines, rowClass, textClass, multiline }: TradingItem) {
  return (
    <div
      className={`flex rounded-[24px] bg-[#FEE0E0] px-[8px] transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_10px_24px_rgba(244,0,9,0.10)] ${
        multiline ? "items-start py-[6px]" : "items-center py-[4px]"
      } ${rowClass}`}
    >
      <img
        src="/images/b1-icon.png"
        alt=""
        className={`h-[28px] w-[28px] shrink-0 ${multiline ? "mt-[14px]" : ""}`}
      />

      <p className={`ml-[16.8px] leading-[120%] tracking-[0px] text-[#0F1114] ${textClass}`}>
        {lines.map((line, index) => (
          <span key={index}>
            {line}
            {index < lines.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>
    </div>
  );
}

export default function TradingSection() {
  return (
    <section className="bg-[#FFFFFF] px-[50px] pt-[8px] pb-[48px]">
      <div className="mx-auto max-w-[1444px] rounded-[24px] border border-[#D9D9D9] bg-white px-[35px] py-[28px]">
        <div className="flex items-start gap-[48px]">
          {/* LEFT */}
          <div className="w-[610px] shrink-0">
            <h2 className="text-[33.6px] font-extrabold leading-[150%] tracking-[-0.08px] text-[#0F1114]">
              Week 4 - Trading
            </h2>

            <p className="mt-[8px] text-[32px] font-semibold italic leading-[150%] tracking-[-0.08px] text-[#F40109]">
              How Top Traders Beat the Markets
            </p>

            <div className="mt-[38px] flex flex-col gap-[16.8px]">
              {tradingItems.map((item, index) => (
                <TradingItemRow key={index} {...item} />
              ))}
            </div>

            <button
              type="button"
              className="mt-[30px] inline-flex h-[50.4px] w-[572.4px] items-center justify-center gap-[12px] rounded-[11.2px] bg-[#F40009] px-[22.4px] py-[11.2px] text-[19.6px] font-semibold leading-[28px] tracking-[0.2px] text-white transition-all duration-200 hover:scale-[1.01] hover:animate-[shake_0.35s_ease-in-out] hover:shadow-[0_0_0_4px_rgba(244,0,9,0.16),0_12px_28px_rgba(244,0,9,0.28)]"
            >
              <span>Start Learning Now</span>
              <img
                src="/images/arrow-right.png"
                alt=""
                className="h-[28px] w-[28px] object-contain"
              />
            </button>
          </div>

          {/* RIGHT IMAGE */}
<div className="w-[623px] shrink-0">
  <div className="group relative overflow-hidden rounded-[15px] transition-all duration-300 hover:shadow-[0_0_40px_rgba(244,0,9,0.28)]">
    <img
      src="/images/trading-hero.png"
      alt="Trading lesson preview"
      className="h-[579.6px] w-full rounded-[15px] object-cover transition-all duration-300 group-hover:scale-[1.05] group-hover:brightness-105"
    />
    <div className="pointer-events-none absolute inset-0 rounded-[15px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(244,0,9,0.18)_0%,transparent_65%)]" />
  </div>
</div>
        </div>
      </div>
    </section>

  );
}