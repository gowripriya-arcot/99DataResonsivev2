import { Zap, ShieldCheck, BadgeCheck, RotateCcw } from "lucide-react";

const featureItems = [
  {
    title: "Quick Delivery",
    description:
      "Fast access to service data and quick response after purchase.",
    icon: <Zap className="h-4 w-4 text-white sm:h-5 sm:w-5" />,
  },
  {
    title: "Secure Payment",
    description: "Safe payment process with reliable delivery support.",
    icon: <ShieldCheck className="h-4 w-4 text-white sm:h-5 sm:w-5" />,
  },
  {
    title: "Best Quality",
    description:
      "Updated listings with better coverage and verified data quality.",
    icon: <BadgeCheck className="h-4 w-4 text-white sm:h-5 sm:w-5" />,
  },
  {
    title: "Return Guarantee",
    description:
      "Support team helps for issues related to access and usage.",
    icon: <RotateCcw className="h-4 w-4 text-white sm:h-5 sm:w-5" />,
  },
];

export default function DetailfeatureSection() {
  return (
    <div className="mt-10 sm:mt-12 lg:mt-16">
      <style>
        {`
          .feature-scroll::-webkit-scrollbar {
            display: none;
          }

          .feature-scroll {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>

      <div className="rounded-[22px] bg-[#ecfdf5] p-2 sm:rounded-[26px] sm:p-3 md:p-4">
        <div className="feature-scroll overflow-x-auto overflow-y-hidden">
          <div className="grid min-w-[760px] grid-cols-4 overflow-hidden rounded-[18px] border border-[#bbf7d0] bg-[#f0fdf4] sm:rounded-[22px]">
            {featureItems.map((item, index) => (
              <div
                key={item.title}
                className={`flex min-w-0 items-start gap-3 px-3 py-4 sm:gap-4 sm:px-4 sm:py-5 md:px-5 md:py-6 lg:px-6 ${
                  index !== featureItems.length - 1
                    ? "border-r border-[#bbf7d0]"
                    : ""
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#0f1535] text-white sm:h-11 sm:w-11 sm:rounded-[15px] md:h-12 md:w-12 md:rounded-2xl">
                  {item.icon}
                </div>

                <div className="min-w-0 pt-0.5">
                  <h3 className="text-[13px] font-bold leading-5 text-[#0f1535] sm:text-[14px] md:text-[15px] lg:text-[16px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-5 text-slate-600 sm:mt-2 sm:text-[12px] sm:leading-6 md:text-[13px] md:leading-6 lg:text-[14px] lg:leading-7">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}