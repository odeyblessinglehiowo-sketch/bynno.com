"use client";

import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "Is the full course really free?",
    answer: "Yes, absolutely!",
  },
  {
    question: "Do I get a certificate when I’ve completed the lessons?",
    answer: "use bynno",
  },
  {
    question: "How can I collect Bynno points?",
    answer: "use bynno",
  },
  {
    question: "What do I get if I refer my friends to the course?",
    answer: "use bynno",
  },
  {
    question: "Are there live classes where I can ask questions about crypto?",
    answer: "use bynno",
  },
  {
    question: "Will the Bynno crypto course help me in my career?",
    answer: "use bynno",
  },
  {
    question: "Can I chat with other learners in the Bynno crypto school?",
    answer: "use bynno",
  },
];

function FAQCard({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[12px] border transition-all duration-200 ${
           isOpen
          ? "border-transparent bg-[#0F1114] shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
          : "border-white/60 bg-transparent hover:-translate-y-[1px] hover:border-white/80 hover:bg-white/[0.03]"
      }`}

>
      <button
  type="button"
  onClick={onToggle}
  className={`flex w-full items-center justify-between gap-[24px] px-[24px] py-[24px] text-left transition-all duration-200 ${
    isOpen ? "cursor-default" : "cursor-pointer"
  }`}
>
  <p className="max-w-[502px] text-[27px] font-semibold leading-[116%] tracking-[-0.08px] text-white">
    {item.question}
  </p>

  <div className="relative h-[56px] w-[56px] shrink-0">
    <img
      src={isOpen ? "/images/faq-minus.png" : "/images/faq-plus.png"}
      alt=""
      className="h-full w-full object-contain pointer-events-none"
    />
  </div>
</button>
      {isOpen ? (
        <div className="px-[24px] pb-[24px] pt-0">
          <p className="max-w-[568px] text-[24px] font-light leading-[120%] tracking-[0px] text-white/80">
            {item.answer}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
  <section className="relative overflow-hidden bg-[linear-gradient(90deg,#560003_0%,#7D0004_35%,#B10006_100%)] px-[85px] py-[120px] text-white">
      <img
        src="/images/faq-b.png"
        alt=""
        className="pointer-events-none absolute left-[80px] top-[260px] h-[847px] w-[555px] opacity-65"
      />

      <div className="relative mx-auto flex max-w-[1280px] items-start gap-[64px]">
        <div className="w-[600px] shrink-0">
          <h2 className="max-w-[394px] text-[45px] font-extrabold leading-[116%] tracking-[-0.08px] text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex w-[616px] shrink-0 flex-col gap-[28px]">
          {faqs.map((item, index) => (
            <FAQCard
              key={item.question}
              item={item}
              index={index}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex((current) => (current === index ? -1 : index))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}