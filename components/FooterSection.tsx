import React from "react";

const companyLinks = [
  "About",
  "Partnerships",
  "Contribute",
  "Referral Points",
  "Terms Of Service",
  "Disclaimer",
];

const courseLinks = [
  "Starter Lessons - Week 1",
  "Intermediate Lessons - Week 2",
  "Advanced Lessons - Week 3",
  "Trading - Week 4",
  "Bonus Resources",
  "How-To Guides",
  "Games",
];

const communityLinks = [
  { label: "X", icon: "/images/social-x.png", href: "https://www.x.com/UseBynno" },
  { label: "TikTok", icon: "/images/social-tiktok.png", href: "https://www.tiktok.com/@usebynno?_r=1&_t=ZS-96EmEoTmD5O" },
  { label: "Facebook", icon: "/images/social-facebook.png", href: "https://www.facebook.com/share/1EF2hSS5vx/" },
  { label: "Telegram", icon: "/images/social-telegram.png", href: "https://t.me/useBynno" },
  { label: "WhatsApp", icon: "/images/social-whatsapp.png", href: "#" },
];

const bottomIcons = [
  { icon: "/images/social-x.png", href: "https://www.x.com/UseBynno" },
  { icon: "/images/social-tiktok.png", href: "https://www.tiktok.com/@usebynno?_r=1&_t=ZS-96EmEoTmD5O" },
  { icon: "/images/social-facebook.png", href: "https://www.facebook.com/share/1EF2hSS5vx/" },
  { icon: "/images/social-telegram.png", href: "https://t.me/useBynno" },
  { icon: "/images/social-whatsapp.png", href: "#" },
];

export default function FooterSection() {
  return (
    <footer className="bg-white text-[#2B2B2B]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-[35px] pt-[68px] pb-[38px]">
        <div className="flex items-start justify-between gap-[56px]">
          <div className="w-[450px] shrink-0">
            <img
              src="/images/bynno-logo-red.png"
              alt="Bynno"
              className="h-[30px] w-auto"
            />

            <div className="mt-[34px] flex items-start gap-[12px]">
              <img
                src="/images/phone-in-hand.png"
                alt=""
                className="mt-[2px] h-[24px] w-[24px] shrink-0 object-contain"
              />

              <div className="text-[16px] leading-[1.45] text-[#6E6E6E]">
                <p>Get in Contact:</p>
                <a
                  href="mailto:Team@Bynno.com"
                  className="text-[#2A68D1] underline underline-offset-2 transition-colors duration-200 hover:text-[#1F5FC0]"
                >
                  Team@Bynno.com
                </a>
                <p className="mt-[12px] text-[#2B2B2B]">Live Chat</p>
                <p className="mt-[10px] text-[#2B2B2B]">FAQ</p>
              </div>
            </div>
          </div>

          <div className="w-[220px] shrink-0">
            <h3 className="text-[20px] font-semibold uppercase tracking-[0px] text-[#8A8A8A]">
              Bynno
            </h3>

            <ul className="mt-[30px] space-y-[16px] text-[14px] leading-[1.35] text-[#2B2B2B]">
              {companyLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors duration-200 hover:text-[#F40009]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-[320px] shrink-0">
            <h3 className="text-[20px] font-semibold uppercase tracking-[0px] text-[#8A8A8A]">
              Courses
            </h3>

            <ul className="mt-[30px] space-y-[16px] text-[14px] leading-[1.35] text-[#2B2B2B]">
              {courseLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors duration-200 hover:text-[#F40009]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-[180px] shrink-0">
            <h3 className="text-[20px] font-semibold uppercase tracking-[0px] text-[#8A8A8A]">
              Communities
            </h3>

        <ul className="mt-[30px] space-y-[14px] text-[14px] leading-[1.35] text-[#2B2B2B]">
  {communityLinks.map((item) => (
    <li key={item.label}>
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-[12px] transition-all duration-200 hover:-translate-y-[1px] hover:text-[#F40009]"
      >
        <img
          src={item.icon}
          alt={item.label}
          className="h-[24px] w-[24px] object-contain opacity-90 transition-all duration-200 hover:opacity-100"
        />

        <span>{item.label}</span>
      </a>
    </li>
  ))}
</ul>
          </div>
        </div>

        <div className="mt-[60px] flex items-center justify-between">
          <p className="text-[14px] text-[#7A7A7A]">
            © Copyright 2026 Bynno.{" "}
            <a
              href="#"
              className="underline underline-offset-2 transition-colors duration-200 hover:text-[#2A68D1]"
            >
              Privacy Policy
            </a>
            .
          </p>

          <div className="flex items-center gap-[10px]">
            {bottomIcons.map((item, index) => (
              <a
                key={`${item.icon}-${index}`}
                href={item.href}
        target="_blank"
        rel="noopener noreferrer"
                className="transition-all duration-200 hover:-translate-y-[5px] hover:opacity-100"
              >
                <img
                  src={item.icon}
                  alt=""
                  className="h-[24px] w-[24px] object-contain opacity-65 brightness-125 contrast-75 transition-all duration-200 hover:opacity-85 hover:brightness-100 hover:contrast-100"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}