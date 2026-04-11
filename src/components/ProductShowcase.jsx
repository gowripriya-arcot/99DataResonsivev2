

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { showcaseGroups } from "../data/categoryDetails";

// function CategoryCard({ item, tone }) {
//   const navigate = useNavigate();

//   const handleCardClick = () => {
//   navigate(`/dataset/${item.slug}`);
// };

//   return (
//     <div
//       onClick={handleCardClick}
//       className="w-[95px] shrink-0 cursor-pointer sm:w-[105px] md:w-[115px]"
//     >
//       <div
//         className={`relative h-[125px] overflow-hidden rounded-[16px] border border-white/80 shadow-sm transition hover:-translate-y-1 sm:h-[135px] md:h-[145px] ${tone}`}
//       >
//         <img
//           src={item.image}
//           alt={item.title}
//           className="h-full w-full object-cover"
//         />
//         <div className="absolute inset-0 bg-white/10" />
//       </div>

//       <p className="mt-4 text-center text-[11px] font-semibold text-[#1f2340]">
//         {item.title}
//       </p>
//     </div>
//   );
// }

// function Dots({ colorClass, positionClass }) {
//   return (
//     <div className={`absolute grid grid-cols-4 gap-[6px] ${positionClass} ${colorClass}`}>
//       {Array.from({ length: 8 }).map((_, i) => (
//         <span key={i} className="h-[5px] w-[5px] rounded-full bg-current"></span>
//       ))}
//     </div>
//   );
// }

// function ArrowButton({ direction, onClick, side }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#dbe4f0] bg-white text-[18px] font-bold text-[#2563eb] shadow-md transition hover:scale-105 hover:bg-[#2563eb] hover:text-white ${
//         side === "left" ? "-left-4" : "-right-4"
//       }`}
//     >
//       {direction === "left" ? "←" : "→"}
//     </button>
//   );
// }

// function ShowcaseBox({
//   title,
//   description,
//   categoryName,
//   items,
//   bgColor,
//   circleColor,
//   dotColor,
//   tones,
//   onPrev,
//   onNext,
// }) {
//   return (
//     <div
//       className={`relative min-h-[300px] overflow-hidden rounded-[22px] px-7 pb-8 pt-8 md:min-h-[330px] md:px-9 md:pb-9 md:pt-9 ${bgColor}`}
//     >
//       <div className={`absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-70 ${circleColor}`} />
//       <div className={`absolute -bottom-8 -left-8 h-20 w-20 rounded-full opacity-70 ${circleColor}`} />
//       <Dots colorClass={dotColor} positionClass="right-8 top-16" />

//       <div className="relative z-10">
//         <h2 className="mb-2 text-[24px] font-black text-[#1f2340] md:text-[26px]">
//           {title}
//         </h2>

//         <p className="mb-1 text-[14px] font-semibold text-[#2563eb]">
//           {categoryName}
//         </p>

//         <p className="mb-7 min-h-[48px] max-w-[440px] line-clamp-2 text-[12px] leading-6 text-[#64748b]">
//           {description}
//         </p>

//         <div className="relative px-6">
//           <ArrowButton direction="left" onClick={onPrev} side="left" />

//           <div className="flex items-start justify-center gap-4">
//             {items.map((item, index) => (
//               <CategoryCard
//                 key={item.slug}
//                 item={item}
//                 tone={tones[index % tones.length]}
//               />
//             ))}
//           </div>

//           <ArrowButton direction="right" onClick={onNext} side="right" />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function ProductShowcase() {
//   const [groupIndex, setGroupIndex] = useState(0);
//   const totalGroups = showcaseGroups.length;
//   const currentGroup = showcaseGroups[groupIndex];

//   const nextGroup = () => {
//     setGroupIndex((prev) => (prev + 1) % totalGroups);
//   };

//   const prevGroup = () => {
//     setGroupIndex((prev) => (prev - 1 + totalGroups) % totalGroups);
//   };

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setGroupIndex((prev) => (prev + 1) % totalGroups);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [totalGroups]);

//   const theme = {
//     recommendedBg: "bg-[#fff1f2]",
//     recommendedCircle: "bg-[#fecdd3]",
//     recommendedDot: "text-[#ef4444]",
//     recommendedTones: [
//       "bg-[#fbcfe8]",
//       "bg-[#fecdd3]",
//       "bg-[#ffe4e6]",
//       "bg-[#fda4af]",
//     ],

//     trendingBg: "bg-[#eff6ff]",
//     trendingCircle: "bg-[#bfdbfe]",
//     trendingDot: "text-[#2563eb]",
//     trendingTones: [
//       "bg-[#dbeafe]",
//       "bg-[#bfdbfe]",
//       "bg-[#cfe2ff]",
//       "bg-[#d6e8ff]",
//     ],
//   };

//   return (
//     <section className="mt-14 pb-12">
//       <div className="mx-auto w-full max-w-[1380px] px-2 sm:px-1">
//         <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
//           <ShowcaseBox
//             title="Recommended Datasets"
//             description={currentGroup.recommendedDescription}
//             categoryName={currentGroup.category}
//             items={currentGroup.recommendedItems}
//             bgColor={theme.recommendedBg}
//             circleColor={theme.recommendedCircle}
//             dotColor={theme.recommendedDot}
//             tones={theme.recommendedTones}
//             onPrev={prevGroup}
//             onNext={nextGroup}
//           />

//           <ShowcaseBox
//             title="Popular Business Data"
//             description={currentGroup.trendingDescription}
//             categoryName={currentGroup.category}
//             items={currentGroup.trendingItems}
//             bgColor={theme.trendingBg}
//             circleColor={theme.trendingCircle}
//             dotColor={theme.trendingDot}
//             tones={theme.trendingTones}
//             onPrev={prevGroup}
//             onNext={nextGroup}
//           />
//         </div>

//         <div className="mt-5 flex justify-center gap-2">
//           {showcaseGroups.map((group, index) => (
//             <button
//               key={group.category}
//               onClick={() => setGroupIndex(index)}
//               className={`h-2.5 rounded-full transition-all ${
//                 index === groupIndex ? "w-8 bg-[#2563eb]" : "w-2.5 bg-[#cbd5e1]"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }





// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { showcaseGroups } from "../data/categoryDetails";

// function CategoryCard({ item }) {
//   const navigate = useNavigate();

//   const handleCardClick = () => {
//     navigate(`/dataset/${item.slug}`);
//   };

//   return (
//     <div onClick={handleCardClick} className="min-w-0 cursor-pointer">
//       <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[14px] bg-[#eef2f7] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-[16px]">
//         <img
//           src={item.image}
//           alt={item.title}
//           className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
//       </div>

//       <p className="mt-2 line-clamp-2 text-left text-[10px] font-semibold leading-4 text-[#1f2340] sm:mt-3 sm:text-[11px] sm:leading-5 md:text-[12px]">
//         {item.title}
//       </p>
//     </div>
//   );
// }

// function ArrowButton({ direction, onClick, side }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`absolute top-[42%] z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[14px] font-bold text-[#1f2340] shadow-md transition hover:scale-105 sm:h-9 sm:w-9 sm:text-[15px] md:h-10 md:w-10 md:text-[16px] ${
//         side === "left" ? "left-1 sm:left-2" : "right-1 sm:right-2"
//       }`}
//     >
//       {direction === "left" ? "←" : "→"}
//     </button>
//   );
// }

// function ShowcaseBox({ title, description, categoryName, items, bgClass }) {
//   const [visibleCount, setVisibleCount] = useState(4);
//   const [startIndex, setStartIndex] = useState(0);

//   useEffect(() => {
//     const updateVisibleCount = () => {
//       if (window.innerWidth < 640) {
//         setVisibleCount(2);
//       } else if (window.innerWidth < 1024) {
//         setVisibleCount(3);
//       } else {
//         setVisibleCount(4);
//       }
//     };

//     updateVisibleCount();
//     window.addEventListener("resize", updateVisibleCount);

//     return () => window.removeEventListener("resize", updateVisibleCount);
//   }, []);

//   useEffect(() => {
//     setStartIndex(0);
//   }, [items, visibleCount]);

//   const safeItems = items || [];
//   const canSlide = safeItems.length > visibleCount;

//   const visibleItems = useMemo(() => {
//     if (!safeItems.length) return [];
//     if (safeItems.length <= visibleCount) return safeItems;

//     return Array.from({ length: visibleCount }, (_, idx) => {
//       return safeItems[(startIndex + idx) % safeItems.length];
//     });
//   }, [safeItems, startIndex, visibleCount]);

//   const handlePrevItems = () => {
//     if (!canSlide) return;
//     setStartIndex((prev) => (prev - 1 + safeItems.length) % safeItems.length);
//   };

//   const handleNextItems = () => {
//     if (!canSlide) return;
//     setStartIndex((prev) => (prev + 1) % safeItems.length);
//   };

//   const gridClass =
//     visibleCount === 2
//       ? "grid-cols-2"
//       : visibleCount === 3
//       ? "grid-cols-3"
//       : "grid-cols-4";

//   return (
//     <div
//       className={`relative overflow-hidden rounded-[18px] px-3 pb-4 pt-4 sm:rounded-[20px] sm:px-4 sm:pb-5 sm:pt-5 md:px-5 md:pb-6 md:pt-5 lg:rounded-[22px] lg:px-6 lg:pb-7 lg:pt-6 ${bgClass}`}
//     >
//       <div className="relative z-10">
//         <div className="mb-4">
//           <h2 className="text-[17px] font-black text-[#111827] sm:text-[19px] md:text-[20px] lg:text-[24px]">
//             {title}
//           </h2>

//           <p className="mt-1 text-[11px] font-semibold text-[#2563eb] sm:text-[12px] md:text-[13px]">
//             {categoryName}
//           </p>

//           <p className="mt-2 max-w-[460px] text-[10px] leading-5 text-[#64748b] sm:text-[11px] md:text-[12px] md:leading-5">
//             {description}
//           </p>
//         </div>

//         <div className="relative px-7 sm:px-8 md:px-10">
//           {canSlide && (
//             <>
//               <ArrowButton direction="left" onClick={handlePrevItems} side="left" />
//               <ArrowButton direction="right" onClick={handleNextItems} side="right" />
//             </>
//           )}

//           <div className={`grid ${gridClass} gap-2 sm:gap-3 md:gap-4`}>
//             {visibleItems.map((item, index) => (
//               <CategoryCard key={`${item.slug}-${index}`} item={item} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function ProductShowcase() {
//   const [groupIndex, setGroupIndex] = useState(0);
//   const totalGroups = showcaseGroups.length;
//   const currentGroup = showcaseGroups[groupIndex];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setGroupIndex((prev) => (prev + 1) % totalGroups);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [totalGroups]);

//   return (
//     <section className="mt-8 pb-8 sm:mt-10 sm:pb-10 lg:mt-12 lg:pb-12">
//       <div className="mx-auto w-full max-w-[1380px]">
//         <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-2">
//           <ShowcaseBox
//             title="Recommended Datasets"
//             description={currentGroup.recommendedDescription}
//             categoryName={currentGroup.category}
//             items={currentGroup.recommendedItems}
//             bgClass="bg-[#fff7f7]"
//           />

//           <ShowcaseBox
//             title="Popular Business Data"
//             description={currentGroup.trendingDescription}
//             categoryName={currentGroup.category}
//             items={currentGroup.trendingItems}
//             bgClass="bg-[#f7fbff]"
//           />
//         </div>

//         <div className="mt-4 flex justify-center gap-2 sm:mt-5">
//           {showcaseGroups.map((group, index) => (
//             <button
//               key={group.category}
//               onClick={() => setGroupIndex(index)}
//               className={`h-2.5 rounded-full transition-all ${
//                 index === groupIndex ? "w-8 bg-[#2563eb]" : "w-2.5 bg-[#cbd5e1]"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { showcaseGroups } from "../data/categoryDetails";

// function CategoryCard({ item }) {
//   const navigate = useNavigate();

//   const handleCardClick = () => {
//     navigate(`/dataset/${item.slug}`);
//   };

//   return (
//     <div onClick={handleCardClick} className="min-w-0 cursor-pointer">
//       <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[14px] bg-[#eef2f7] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-[16px]">
//         <img
//           src={item.image}
//           alt={item.title}
//           className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
//       </div>

//       <p className="mt-2 line-clamp-2 text-left text-[10px] font-semibold leading-4 text-[#1f2340] sm:mt-3 sm:text-[11px] sm:leading-5 md:text-[12px]">
//         {item.title}
//       </p>
//     </div>
//   );
// }

// function ArrowButton({ direction, onClick, side }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`absolute top-[42%] z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[14px] font-bold text-[#1f2340] shadow-md transition hover:scale-105 sm:h-9 sm:w-9 sm:text-[15px] md:h-10 md:w-10 md:text-[16px] ${
//         side === "left" ? "left-1 sm:left-2" : "right-1 sm:right-2"
//       }`}
//     >
//       {direction === "left" ? "←" : "→"}
//     </button>
//   );
// }

// function ShowcaseBox({ title, description, categoryName, items, bgClass }) {
//   const [visibleCount, setVisibleCount] = useState(4);
//   const [currentIndex, setCurrentIndex] = useState(4);
//   const [disableTransition, setDisableTransition] = useState(false);

//   useEffect(() => {
//     const updateVisibleCount = () => {
//       if (window.innerWidth < 640) {
//         setVisibleCount(2);
//       } else if (window.innerWidth < 1024) {
//         setVisibleCount(3);
//       } else {
//         setVisibleCount(4);
//       }
//     };

//     updateVisibleCount();
//     window.addEventListener("resize", updateVisibleCount);

//     return () => window.removeEventListener("resize", updateVisibleCount);
//   }, []);

//   const safeItems = items || [];
//   const canSlide = safeItems.length > visibleCount;

//   const displayItems = useMemo(() => {
//     if (!safeItems.length) return [];
//     if (!canSlide) return safeItems;

//     const prefix = safeItems.slice(-visibleCount);
//     const suffix = safeItems.slice(0, visibleCount);
//     return [...prefix, ...safeItems, ...suffix];
//   }, [safeItems, visibleCount, canSlide]);

//   useEffect(() => {
//     if (!canSlide) {
//       setCurrentIndex(0);
//       return;
//     }

//     setDisableTransition(true);
//     setCurrentIndex(visibleCount);

//     const raf1 = requestAnimationFrame(() => {
//       const raf2 = requestAnimationFrame(() => {
//         setDisableTransition(false);
//       });
//       return () => cancelAnimationFrame(raf2);
//     });

//     return () => cancelAnimationFrame(raf1);
//   }, [items, visibleCount, canSlide]);

//   useEffect(() => {
//     if (!canSlide) return;

//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => prev + 1);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [canSlide]);

//   useEffect(() => {
//     if (!canSlide) return;

//     let timeoutId;

//     if (currentIndex === safeItems.length + visibleCount) {
//       timeoutId = setTimeout(() => {
//         setDisableTransition(true);
//         setCurrentIndex(visibleCount);

//         requestAnimationFrame(() => {
//           requestAnimationFrame(() => {
//             setDisableTransition(false);
//           });
//         });
//       }, 700);
//     }

//     if (currentIndex === 0) {
//       timeoutId = setTimeout(() => {
//         setDisableTransition(true);
//         setCurrentIndex(safeItems.length);

//         requestAnimationFrame(() => {
//           requestAnimationFrame(() => {
//             setDisableTransition(false);
//           });
//         });
//       }, 700);
//     }

//     return () => clearTimeout(timeoutId);
//   }, [currentIndex, canSlide, safeItems.length, visibleCount]);

//   const handlePrevItems = () => {
//     if (!canSlide) return;
//     setCurrentIndex((prev) => prev - 1);
//   };

//   const handleNextItems = () => {
//     if (!canSlide) return;
//     setCurrentIndex((prev) => prev + 1);
//   };

//   const cardWidthClass =
//     visibleCount === 2
//       ? "basis-1/2"
//       : visibleCount === 3
//       ? "basis-1/3"
//       : "basis-1/4";

//   const gridClass =
//     safeItems.length === 1
//       ? "grid-cols-1"
//       : safeItems.length === 2
//       ? "grid-cols-2"
//       : safeItems.length === 3
//       ? "grid-cols-3"
//       : "grid-cols-4";

//   return (
//     <div
//       className={`relative overflow-hidden rounded-[18px] px-3 pb-4 pt-4 sm:rounded-[20px] sm:px-4 sm:pb-5 sm:pt-5 md:px-5 md:pb-6 md:pt-5 lg:rounded-[22px] lg:px-6 lg:pb-7 lg:pt-6 ${bgClass}`}
//     >
//       <div className="relative z-10">
//         <div className="mb-4">
//           <h2 className="text-[17px] font-black text-[#111827] sm:text-[19px] md:text-[20px] lg:text-[24px]">
//             {title}
//           </h2>

//           <p className="mt-1 text-[11px] font-semibold text-[#2563eb] sm:text-[12px] md:text-[13px]">
//             {categoryName}
//           </p>

//           <p className="mt-2 max-w-[460px] text-[10px] leading-5 text-[#64748b] sm:text-[11px] md:text-[12px] md:leading-5">
//             {description}
//           </p>
//         </div>

//         <div className="relative px-7 sm:px-8 md:px-10">
//           {canSlide && (
//             <>
//               <ArrowButton
//                 direction="left"
//                 onClick={handlePrevItems}
//                 side="left"
//               />
//               <ArrowButton
//                 direction="right"
//                 onClick={handleNextItems}
//                 side="right"
//               />
//             </>
//           )}

//           {canSlide ? (
//             <div className="overflow-hidden">
//               <div
//                 className={`flex ${
//                   disableTransition
//                     ? ""
//                     : "transition-transform duration-700 ease-in-out"
//                 }`}
//                 style={{
//                   transform: `translateX(-${
//                     currentIndex * (100 / visibleCount)
//                   }%)`,
//                 }}
//               >
//                 {displayItems.map((item, index) => (
//                   <div
//                     key={`${item.slug}-${index}`}
//                     className={`${cardWidthClass} flex-shrink-0 px-1 sm:px-1.5 md:px-2`}
//                   >
//                     <CategoryCard item={item} />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ) : (
//             <div className={`grid ${gridClass} gap-2 sm:gap-3 md:gap-4`}>
//               {safeItems.map((item) => (
//                 <CategoryCard key={item.slug} item={item} />
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function ProductShowcase() {
//   const [groupIndex, setGroupIndex] = useState(0);
//   const totalGroups = showcaseGroups.length;
//   const currentGroup = showcaseGroups[groupIndex];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setGroupIndex((prev) => (prev + 1) % totalGroups);
//     }, 10000);

//     return () => clearInterval(interval);
//   }, [totalGroups]);

//   return (
//     <section className="mt-8 pb-8 sm:mt-10 sm:pb-10 lg:mt-12 lg:pb-12">
//       <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-5 lg:px-6">
//         <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-2">
//           <ShowcaseBox
//             title="Recommended Datasets"
//             description={currentGroup.recommendedDescription}
//             categoryName={currentGroup.category}
//             items={currentGroup.recommendedItems}
//             bgClass="bg-[#fff7f7]"
//           />

//           <ShowcaseBox
//             title="Popular Business Data"
//             description={currentGroup.trendingDescription}
//             categoryName={currentGroup.category}
//             items={currentGroup.trendingItems}
//             bgClass="bg-[#f7fbff]"
//           />
//         </div>

//         <div className="mt-4 flex justify-center gap-2 sm:mt-5">
//           {showcaseGroups.map((group, index) => (
//             <button
//               key={group.category}
//               onClick={() => setGroupIndex(index)}
//               className={`h-2.5 rounded-full transition-all ${
//                 index === groupIndex ? "w-8 bg-[#2563eb]" : "w-2.5 bg-[#cbd5e1]"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { showcaseGroups } from "../data/categoryDetails";

function CategoryCard({ item, tone }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/dataset/${item.slug}`);
  };

  return (
    <div onClick={handleCardClick} className="w-full cursor-pointer">
      <div
        className={`relative h-[92px] overflow-hidden rounded-[12px] border border-white/80 shadow-sm transition duration-300 hover:-translate-y-1 xs:h-[100px] sm:h-[112px] md:h-[140px] lg:h-[138px] xl:h-[145px] ${tone}`}
      >
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-white/10" />
      </div>

      <p className="mt-2 line-clamp-2 text-center text-[10px] font-semibold leading-4 text-[#1f2340] sm:text-[11px] md:mt-3 md:text-[11px] lg:mt-4 lg:text-[12px]">
        {item.title}
      </p>
    </div>
  );
}

function Dots({ colorClass, positionClass }) {
  return (
    <div
      className={`absolute hidden sm:grid grid-cols-4 gap-[6px] ${positionClass} ${colorClass}`}
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className="h-[5px] w-[5px] rounded-full bg-current"
        ></span>
      ))}
    </div>
  );
}

function ShowcaseBox({
  title,
  description,
  categoryName,
  items,
  bgColor,
  circleColor,
  dotColor,
  tones,
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[16px] px-3 pb-4 pt-4 sm:rounded-[18px] sm:px-4 sm:pb-5 sm:pt-5 md:rounded-[20px] md:px-5 md:pb-6 md:pt-6 lg:rounded-[22px] lg:px-6 lg:pb-7 lg:pt-7 xl:px-8 xl:pb-8 xl:pt-8 ${bgColor}`}
    >
      <div
        className={`absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-70 sm:h-20 sm:w-20 lg:-right-6 lg:-top-6 lg:h-28 lg:w-28 ${circleColor}`}
      />
      <div
        className={`absolute -bottom-5 -left-5 h-12 w-12 rounded-full opacity-70 sm:h-14 sm:w-14 lg:-bottom-8 lg:-left-8 lg:h-20 lg:w-20 ${circleColor}`}
      />

      <Dots
        colorClass={dotColor}
        positionClass="right-5 top-8 md:right-6 md:top-10 lg:right-8 lg:top-16"
      />

      <div className="relative z-10">
        <h2 className="mb-1.5 text-[16px] font-black text-[#1f2340] sm:text-[18px] md:text-[21px] lg:text-[24px] xl:text-[26px]">
          {title}
        </h2>

        <p className="mb-1 text-[10px] font-semibold text-[#2563eb] sm:text-[12px] md:text-[13px] lg:text-[14px]">
          {categoryName}
        </p>

        <p className="mb-4 max-w-[500px] text-[10px] leading-5 text-[#64748b] sm:mb-5 sm:text-[11px] md:mb-6 md:text-[12px] md:leading-6 lg:mb-7 lg:text-[13px]">
          {description}
        </p>

        <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-3 lg:gap-4">
          {items.slice(0, 4).map((item, index) => (
            <CategoryCard
              key={item.slug}
              item={item}
              tone={tones[index % tones.length]}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const totalGroups = showcaseGroups.length;
  const currentGroup = showcaseGroups[groupIndex];

  useEffect(() => {
    if (isPaused || totalGroups <= 1) return;

    const interval = setInterval(() => {
      setIsVisible(false);

      const timeout = setTimeout(() => {
        setGroupIndex((prev) => (prev + 1) % totalGroups);
        setIsVisible(true);
      }, 450);

      return () => clearTimeout(timeout);
    }, 5200);

    return () => clearInterval(interval);
  }, [isPaused, totalGroups]);

  const handleDotClick = (index) => {
    if (index === groupIndex) return;

    setIsVisible(false);

    setTimeout(() => {
      setGroupIndex(index);
      setIsVisible(true);
    }, 350);
  };

  const theme = {
    recommendedBg: "bg-[#fff1f2]",
    recommendedCircle: "bg-[#fecdd3]",
    recommendedDot: "text-[#ef4444]",
    recommendedTones: [
      "bg-[#fbcfe8]",
      "bg-[#fecdd3]",
      "bg-[#ffe4e6]",
      "bg-[#fda4af]",
    ],

    trendingBg: "bg-[#eff6ff]",
    trendingCircle: "bg-[#bfdbfe]",
    trendingDot: "text-[#2563eb]",
    trendingTones: [
      "bg-[#dbeafe]",
      "bg-[#bfdbfe]",
      "bg-[#cfe2ff]",
      "bg-[#d6e8ff]",
    ],
  };

  return (
    <section className="mt-8 pb-10 sm:mt-10 md:mt-12 lg:mt-14 lg:pb-12">
      <div className="mx-auto w-full max-w-[1380px] px-3 sm:px-4 md:px-5 lg:px-6">
        <div
          className={`grid grid-cols-1 gap-4 transition-all duration-500 ease-in-out md:gap-5 lg:grid-cols-2 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <ShowcaseBox
            title="Recommended Datasets"
            description={currentGroup.recommendedDescription}
            categoryName={currentGroup.category}
            items={currentGroup.recommendedItems}
            bgColor={theme.recommendedBg}
            circleColor={theme.recommendedCircle}
            dotColor={theme.recommendedDot}
            tones={theme.recommendedTones}
          />

          <ShowcaseBox
            title="Popular Business Data"
            description={currentGroup.trendingDescription}
            categoryName={currentGroup.category}
            items={currentGroup.trendingItems}
            bgColor={theme.trendingBg}
            circleColor={theme.trendingCircle}
            dotColor={theme.trendingDot}
            tones={theme.trendingTones}
          />
        </div>

        <div className="mt-4 flex justify-center gap-2 lg:mt-5">
          {showcaseGroups.map((group, index) => (
            <button
              key={group.category}
              onClick={() => handleDotClick(index)}
              type="button"
              aria-label={`Show ${group.category}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === groupIndex ? "w-8 bg-[#2563eb]" : "w-2.5 bg-[#cbd5e1]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}