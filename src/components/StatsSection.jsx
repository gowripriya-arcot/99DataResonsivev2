
// import {
//   Database,
//   FolderKanban,
//   ShieldCheck,
//   ShoppingCart,
//   Users,
// } from "lucide-react";

// export default function StatsSection() {
//   const stats = [
//     {
//       icon: (
//         <div className="rounded-full bg-[#eff6ff] p-4">
//           <Database className="h-8 w-8 text-[#2563eb]" />
//         </div>
//       ),
//       value: "12,500+",
//       label: "Verified Data Records",
//     },
//     {
//       icon: (
//         <div className="rounded-full bg-[#fff1f2] p-4">
//           <FolderKanban className="h-8 w-8 text-[#ef4444]" />
//         </div>
//       ),
//       value: "320+",
//       label: "Datasets Available",
//     },
//     {
//       icon: (
//         <div className="rounded-full bg-[#eff6ff] p-4">
//           <ShieldCheck className="h-8 w-8 text-[#2563eb]" />
//         </div>
//       ),
//       value: "100%",
//       label: "Admin Verified Data",
//     },
//     {
//       icon: (
//         <div className="rounded-full bg-[#fff1f2] p-4">
//           <ShoppingCart className="h-8 w-8 text-[#ef4444]" />
//         </div>
//       ),
//       value: "1,850+",
//       label: "Dataset Purchases",
//     },
//     {
//       icon: (
//         <div className="rounded-full bg-[#eff6ff] p-4">
//           <Users className="h-8 w-8 text-[#2563eb]" />
//         </div>
//       ),
//       value: "950+",
//       label: "Active Buyers",
//     },
//   ];

//   return (
//     <section className="w-full bg-white px-6 py-12 sm:px-8">
//       <div className="mx-auto max-w-[1200px]">
//         <div className="mb-10 text-center">
//           <h2 className="text-3xl font-bold text-[#1f2340] sm:text-4xl">
//             Platform Highlights
//           </h2>

//           <p className="mx-auto mt-3 max-w-[620px] text-sm leading-7 text-[#64748b]">
//             Explore trusted datasets collected and verified by admin for users
//             to browse, purchase, and use for business growth.
//           </p>
//         </div>

//         <div className="grid grid-cols-2 gap-x-6 gap-y-12 text-center md:grid-cols-3 lg:grid-cols-5">
//           {stats.map((item, index) => (
//             <div
//               key={index}
//               className="flex flex-col items-center rounded-[20px] border border-[#e2e8f0] bg-white px-4 py-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
//             >
//               <div className="mb-4">{item.icon}</div>

//               <h2 className="text-[24px] font-bold text-[#1f2340] md:text-[28px]">
//                 {item.value}
//               </h2>

//               <p className="mt-2 text-[14px] font-medium text-[#64748b]">
//                 {item.label}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }




import {
  Database,
  FolderKanban,
  ShieldCheck,
  ShoppingCart,
  Users,
} from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      icon: (
        <div className="rounded-full bg-[#eff6ff] p-3 sm:p-4">
          <Database className="h-6 w-6 text-[#2563eb] sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
        </div>
      ),
      value: "12,500+",
      label: "Verified Data Records",
    },
    {
      icon: (
        <div className="rounded-full bg-[#fff1f2] p-3 sm:p-4">
          <FolderKanban className="h-6 w-6 text-[#ef4444] sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
        </div>
      ),
      value: "320+",
      label: "Datasets Available",
    },
    {
      icon: (
        <div className="rounded-full bg-[#eff6ff] p-3 sm:p-4">
          <ShieldCheck className="h-6 w-6 text-[#2563eb] sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
        </div>
      ),
      value: "100%",
      label: "Admin Verified Data",
    },
    {
      icon: (
        <div className="rounded-full bg-[#fff1f2] p-3 sm:p-4">
          <ShoppingCart className="h-6 w-6 text-[#ef4444] sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
        </div>
      ),
      value: "1,850+",
      label: "Dataset Purchases",
    },
    {
      icon: (
        <div className="rounded-full bg-[#eff6ff] p-3 sm:p-4">
          <Users className="h-6 w-6 text-[#2563eb] sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
        </div>
      ),
      value: "950+",
      label: "Active Buyers",
    },
  ];

  return (
    <section className="w-full bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="text-2xl font-bold text-[#1f2340] sm:text-3xl lg:text-4xl">
            Platform Highlights
          </h2>

          <p className="mx-auto mt-3 max-w-[620px] text-sm leading-6 text-[#64748b] sm:text-[15px] sm:leading-7 lg:text-base">
            Explore trusted datasets collected and verified by admin for users
            to browse, purchase, and use for business growth.
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:gap-5 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0 xl:gap-5">
          {stats.map((item, index) => (
            <div
              key={index}
              className="min-w-[220px] flex-shrink-0 rounded-[18px] border border-[#e2e8f0] bg-white px-4 py-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:min-w-[240px] sm:px-5 sm:py-7 lg:min-w-0 lg:w-full lg:px-4 xl:px-5"
            >
              <div className="mb-4 flex justify-center">{item.icon}</div>

              <h2 className="text-[22px] font-bold text-[#1f2340] sm:text-[24px] lg:text-[26px] xl:text-[28px]">
                {item.value}
              </h2>

              <p className="mt-2 text-[13px] font-medium leading-5 text-[#64748b] sm:text-[14px] lg:text-[14px] xl:text-[15px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}