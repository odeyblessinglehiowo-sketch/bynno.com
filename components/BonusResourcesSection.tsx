type ResourceItem = {
  text: string;
};

const leftItems: ResourceItem[] = [
  { text: "Bynno Crypto Dictionary: A-Z" },
  { text: "Winning presales from early crypto projects" },
  { text: "Airdrops, staking & yield farming" },
  { text: "Proof of Stake & Proof of Work" },
  { text: "Is crypto real money?" },
  { text: "Top biggest exchanges to buy and sell crypto" },
];

const rightItems: ResourceItem[] = [
  { text: "Longing vs Shorting in crypto trading" },
  { text: "10 ways you can use bitcoin" },
  { text: "Crypto coins vs tokens" },
  { text: "Will bitcoin ever replace your everyday money?" },
  { text: "Taxes and crypto trading" },
];

function ResourceRow({ text }: ResourceItem) {
  return (
    <div className="flex items-start gap-[16.2px] px-[19.2px] py-[5.6px] transition-all duration-200 hover:-translate-y-[1px] hover:bg-black/[0.02]">
      <img
        src="/images/b2-icon.png"
        alt=""
        className="h-[48px] w-[48px] shrink-0"
      />

      <p className="max-w-[313.38px] text-[19px] font-regular leading-[120%] tracking-[0px] text-[#0F1114]">
        {text}
      </p>
    </div>
  );
}

export default function BonusResourcesSection() {
  return (
    <section className="bg-[#F40009] px-[48px] py-[68px]">
      <div className="mx-auto max-w-[1340px] rounded-[22px] bg-white px-[38px] py-[38px]">
        <div className="flex items-start gap-[38px]">
          <div className="shrink-0">
            <img
              src="/images/bonus-resources.png"
              alt="Bonus resources"
              className="h-[446.85px] w-[223.03px] rounded-[56px] object-cover"
            />
          </div>

          <div className="flex h-[446.85px] flex-1 min-w-0 flex-col">
            <div className="grid grid-cols-2 gap-x-[56px] gap-y-[24px]">
              <div className="flex flex-col gap-[24px]">
                {leftItems.map((item, index) => (
                  <ResourceRow key={`${item.text}-${index}`} {...item} />
                ))}
              </div>

             <div className="flex flex-col gap-[22px]">
  {rightItems.map((item, index) => (
    <ResourceRow key={`${item.text}-${index}`} {...item} />
  ))}

  <button
    type="button"
    className="mt-[6px] inline-flex h-[48.2px] w-[456.58px] items-center justify-center gap-[19.2px] rounded-[9.6px] border border-[#0F1114]/24 bg-[#120001] px-[19.2px] py-[19.2px] text-[20.16px] font-semibold leading-[28.8px] tracking-[0.2px] text-white transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_0_0_4px_rgba(18,0,1,0.12)]"
  >
    <span>See Full List</span>

    <img
      src="/images/arrow-right.png"
      alt=""
      className="h-[28px] w-[28px] object-contain"
    />
  </button>
</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}