// import React from "react";
// import { Link } from "react-router-dom";

// const categories = [
//   {
//     title: "Real Estate",
//     subtitle: "PROPERTY, SALES",
//     slug: "real-estate",
//     image:
//       "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Hostels",
//     subtitle: "ROOMS, STAY",
//     slug: "hostels",
//     image:
//       "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Hospitals / Clinics",
//     subtitle: "HEALTHCARE",
//     slug: "hospitals",
//     image:
//       "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Overseas",
//     subtitle: "ABROAD, CONSULTING",
//     slug: "overseas",
//     image:
//       "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Education Institutes",
//     subtitle: "LEARNING, COURSES",
//     slug: "education",
//     image:
//       "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
//   },
// ];

// function CategoriesPage() {
//   return (
//     <section className="py-9">
//       <div className="mx-auto max-w-[1350px] px-4">
//         <div className="mb-10 text-center">
//           <h1 className="text-3xl font-bold text-[#1f2340] sm:text-4xl">
//             Browse Data Categories
//           </h1>

//           <p className="mx-auto mt-4 max-w-[620px] text-sm leading-7 text-[#64748b]">
//             Explore admin-collected business data across top categories. Users
//             can view, choose, and purchase verified datasets easily.
//           </p>
//         </div>

//         <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
//           {categories.map((item, index) => (
//             <Link
//               key={index}
//               to={`/category/${item.slug}`}
//               className="group flex flex-col items-center text-center"
//             >
//               <div className="w-full max-w-[220px]">
//                 <div className="overflow-hidden rounded-[22px] border border-[#e2e8f0] bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
//                   <div className="relative h-[300px] w-full overflow-hidden bg-[#eff6ff]">
//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-[#eff6ff]/20 to-transparent" />
//                   </div>
//                 </div>
//               </div>

//               <h3 className="mt-4 flex h-[48px] items-center justify-center text-[14px] font-semibold uppercase tracking-wide text-[#1f2340]">
//                 {item.title}
//               </h3>

//               <p className="mt-1 h-[18px] text-[10px] font-semibold tracking-[0.18em] text-[#ef4444]">
//                 {item.subtitle}
//               </p>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default CategoriesPage;



// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";

// const categories = [
//   {
//     title: "Real Estate",
//     subtitle: "PROPERTY, SALES",
//     slug: "real-estate",
//     image:
//       "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Hostels",
//     subtitle: "ROOMS, STAY",
//     slug: "hostels",
//     image:
//       "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Hospitals / Clinics",
//     subtitle: "HEALTHCARE",
//     slug: "hospitals",
//     image:
//       "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Overseas",
//     subtitle: "ABROAD, CONSULTING",
//     slug: "overseas",
//     image:
//       "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Education Institutes",
//     subtitle: "LEARNING, COURSES",
//     slug: "education",
//     image:
//       "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
//   },
// ];

// const AUTO_DELAY = 15000;
// const SWIPE_THRESHOLD = 45;

// function getWrappedIndex(index) {
//   return (index + categories.length) % categories.length;
// }

// function CategoryCard({
//   item,
//   compact = false,
//   className = "",
//   imageClassName = "",
//   contentClassName = "",
//   titleClassName = "",
//   subtitleClassName = "",
// }) {
//   return (
//     <Link
//       to={`/category/${item.slug}`}
//       className={`group block h-full w-full overflow-hidden rounded-[28px] ${className}`}
//     >
//       <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#0f172a] shadow-[0_14px_34px_rgba(0,0,0,0.22)]">
//         <img
//           src={item.image}
//           alt={item.title}
//           className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] ${imageClassName}`}
//         />

//         <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

//         <div
//           className={`absolute inset-x-0 bottom-0 z-10 ${
//             compact ? "p-3" : "p-4"
//           } ${contentClassName}`}
//         >
//           <h3
//             className={`text-left font-semibold text-white ${
//               compact
//                 ? "line-clamp-2 text-[13px] leading-4"
//                 : "line-clamp-2 text-[15px] leading-5"
//             } ${titleClassName}`}
//           >
//             {item.title}
//           </h3>

//           <p
//             className={`mt-1 text-left font-semibold uppercase tracking-[0.16em] text-white/85 ${
//               compact ? "text-[8px]" : "text-[9px]"
//             } ${subtitleClassName}`}
//           >
//             {item.subtitle}
//           </p>
//         </div>
//       </div>
//     </Link>
//   );
// }

// function MobileStackSlider() {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const timerRef = useRef(null);
//   const startXRef = useRef(0);
//   const diffXRef = useRef(0);
//   const draggingRef = useRef(false);

//   const nextIndex = getWrappedIndex(currentIndex + 1);

//   const clearAutoTimer = () => {
//     if (timerRef.current) {
//       clearTimeout(timerRef.current);
//       timerRef.current = null;
//     }
//   };

//   const scheduleNext = () => {
//     clearAutoTimer();
//     timerRef.current = setTimeout(() => {
//       setCurrentIndex((prev) => getWrappedIndex(prev + 1));
//     }, AUTO_DELAY);
//   };

//   useEffect(() => {
//     scheduleNext();
//     return () => clearAutoTimer();
//   }, [currentIndex]);

//   const goNext = () => {
//     setCurrentIndex((prev) => getWrappedIndex(prev + 1));
//   };

//   const goPrev = () => {
//     setCurrentIndex((prev) => getWrappedIndex(prev - 1));
//   };

//   const handleStart = (clientX) => {
//     draggingRef.current = true;
//     startXRef.current = clientX;
//     diffXRef.current = 0;
//     clearAutoTimer();
//   };

//   const handleMove = (clientX) => {
//     if (!draggingRef.current) return;
//     diffXRef.current = clientX - startXRef.current;
//   };

//   const handleEnd = () => {
//     if (!draggingRef.current) return;

//     draggingRef.current = false;

//     if (diffXRef.current <= -SWIPE_THRESHOLD) {
//       goNext();
//       return;
//     }

//     if (diffXRef.current >= SWIPE_THRESHOLD) {
//       goPrev();
//       return;
//     }

//     scheduleNext();
//   };

//   const handleWheel = (e) => {
//     if (Math.abs(e.deltaY) < 8 && Math.abs(e.deltaX) < 8) return;

//     clearAutoTimer();

//     if (e.deltaY > 0 || e.deltaX > 0) {
//       goNext();
//     } else {
//       goPrev();
//     }
//   };

//   return (
//     <div className="relative mx-auto w-full max-w-[400px]">
//       <div
//         className="relative h-[445px] w-full overflow-hidden"
//         onWheel={handleWheel}
//         onMouseDown={(e) => handleStart(e.clientX)}
//         onMouseMove={(e) => handleMove(e.clientX)}
//         onMouseUp={handleEnd}
//         onMouseLeave={handleEnd}
//         onTouchStart={(e) => handleStart(e.touches[0].clientX)}
//         onTouchMove={(e) => handleMove(e.touches[0].clientX)}
//         onTouchEnd={handleEnd}
//       >
//         <div className="absolute right-[0%] top-[18px] h-[400px] w-[66%] overflow-hidden rounded-tr-[28px] rounded-br-[28px] opacity-55 transition-all duration-500">
//           <div className="ml-[-26px] h-full w-[calc(100%+26px)]">
//             <CategoryCard
//               item={categories[nextIndex]}
//               compact
//               className="pointer-events-none rounded-[28px]"
//               imageClassName="object-cover"
//             />
//           </div>
//         </div>

//         <div className="absolute left-0 top-0 z-20 h-[430px] w-[84%] overflow-hidden rounded-[28px] transition-all duration-500">
//           <CategoryCard
//             item={categories[currentIndex]}
//             className="rounded-[28px]"
//             imageClassName="object-cover"
//             contentClassName="pb-5"
//             titleClassName="text-[20px] leading-[1.15]"
//             subtitleClassName="mt-2 text-[10px] tracking-[0.18em]"
//           />
//         </div>
//       </div>

//       <div className="mt-4 flex items-center justify-center gap-2">
//         {categories.map((_, index) => (
//           <button
//             key={index}
//             type="button"
//             onClick={() => setCurrentIndex(index)}
//             className={`h-[7px] rounded-full transition-all duration-300 ${
//               index === currentIndex
//                 ? "w-7 bg-[#1f2340]"
//                 : "w-[7px] bg-[#cbd5e1]"
//             }`}
//             aria-label={`Go to category ${index + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// function CategoriesRow() {
//   return (
//     <div className="grid grid-cols-5 gap-4 lg:gap-5">
//       {categories.map((item) => (
//         <div key={item.slug} className="overflow-hidden rounded-[26px]">
//           <CategoryCard
//             item={item}
//             className="rounded-[26px]"
//             contentClassName="pb-4"
//           />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default function CategoriesSection() {
//   return (
//     <section className="py-6 sm:py-8 lg:py-10">
//       <div className="mx-auto max-w-[1350px] px-3 sm:px-4 md:px-5 lg:px-4">
//         <div className="mb-5 sm:mb-7 lg:mb-8">
//           <h1 className="text-[24px] font-bold text-[#1f2340] sm:text-[30px] lg:text-4xl">
//             Categories
//           </h1>

//           <p className="mt-3 max-w-[620px] text-[12px] leading-6 text-[#64748b] sm:text-sm sm:leading-7">
//             Explore admin collected business data across top categories. Users
//             can view, choose, and purchase verified datasets easily.
//           </p>
//         </div>

//         <div className="sm:hidden">
//           <MobileStackSlider />
//         </div>

//         <div className="hidden sm:block">
//           <CategoriesRow />
//         </div>
//       </div>
//     </section>
//   );
// }







// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";

// const categories = [
//   {
//     title: "Real Estate",
//     subtitle: "PROPERTY, SALES",
//     slug: "real-estate",
//     image:
//       "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Hostels",
//     subtitle: "ROOMS, STAY",
//     slug: "hostels",
//     image:
//       "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Hospitals / Clinics",
//     subtitle: "HEALTHCARE",
//     slug: "hospitals",
//     image:
//       "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Overseas",
//     subtitle: "ABROAD, CONSULTING",
//     slug: "overseas",
//     image:
//       "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Education Institutes",
//     subtitle: "LEARNING, COURSES",
//     slug: "education",
//     image:
//       "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
//   },
// ];

// const AUTO_DELAY = 15000;
// const SWIPE_THRESHOLD = 45;

// function getWrappedIndex(index) {
//   return (index + categories.length) % categories.length;
// }

// function CategoryCard({
//   item,
//   compact = false,
//   className = "",
//   imageClassName = "",
//   contentClassName = "",
//   titleClassName = "",
//   subtitleClassName = "",
// }) {
//   return (
//     <Link
//       to={`/category/${item.slug}`}
//       className={`group block h-full w-full overflow-hidden rounded-[28px] ${className}`}
//     >
//       <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#0f172a] shadow-[0_14px_34px_rgba(0,0,0,0.22)]">
//         <img
//           src={item.image}
//           alt={item.title}
//           className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] ${imageClassName}`}
//         />

//         <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

//         <div
//           className={`absolute inset-x-0 bottom-0 z-10 ${
//             compact ? "p-3" : "p-4"
//           } ${contentClassName}`}
//         >
//           <h3
//             className={`text-left font-semibold text-white ${
//               compact
//                 ? "line-clamp-2 text-[13px] leading-4"
//                 : "line-clamp-2 text-[15px] leading-5"
//             } ${titleClassName}`}
//           >
//             {item.title}
//           </h3>

//           <p
//             className={`mt-1 text-left font-semibold uppercase tracking-[0.16em] text-white/85 ${
//               compact ? "text-[8px]" : "text-[9px]"
//             } ${subtitleClassName}`}
//           >
//             {item.subtitle}
//           </p>
//         </div>
//       </div>
//     </Link>
//   );
// }

// function MobileStackSlider() {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const timerRef = useRef(null);
//   const startXRef = useRef(0);
//   const diffXRef = useRef(0);
//   const draggingRef = useRef(false);

//   const nextIndex = getWrappedIndex(currentIndex + 1);

//   const clearAutoTimer = () => {
//     if (timerRef.current) {
//       clearTimeout(timerRef.current);
//       timerRef.current = null;
//     }
//   };

//   const scheduleNext = () => {
//     clearAutoTimer();
//     timerRef.current = setTimeout(() => {
//       setCurrentIndex((prev) => getWrappedIndex(prev + 1));
//     }, AUTO_DELAY);
//   };

//   useEffect(() => {
//     scheduleNext();
//     return () => clearAutoTimer();
//   }, [currentIndex]);

//   const goNext = () => {
//     setCurrentIndex((prev) => getWrappedIndex(prev + 1));
//   };

//   const goPrev = () => {
//     setCurrentIndex((prev) => getWrappedIndex(prev - 1));
//   };

//   const handleStart = (clientX) => {
//     draggingRef.current = true;
//     startXRef.current = clientX;
//     diffXRef.current = 0;
//     clearAutoTimer();
//   };

//   const handleMove = (clientX) => {
//     if (!draggingRef.current) return;
//     diffXRef.current = clientX - startXRef.current;
//   };

//   const handleEnd = () => {
//     if (!draggingRef.current) return;

//     draggingRef.current = false;

//     if (diffXRef.current <= -SWIPE_THRESHOLD) {
//       goNext();
//       return;
//     }

//     if (diffXRef.current >= SWIPE_THRESHOLD) {
//       goPrev();
//       return;
//     }

//     scheduleNext();
//   };

//   const handleWheel = (e) => {
//     if (Math.abs(e.deltaY) < 8 && Math.abs(e.deltaX) < 8) return;

//     clearAutoTimer();

//     if (e.deltaY > 0 || e.deltaX > 0) {
//       goNext();
//     } else {
//       goPrev();
//     }
//   };

//   return (
//     <div className="relative mx-auto w-full max-w-[400px]">
//       <div
//         className="relative h-[445px] w-full overflow-hidden"
//         onWheel={handleWheel}
//         onMouseDown={(e) => handleStart(e.clientX)}
//         onMouseMove={(e) => handleMove(e.clientX)}
//         onMouseUp={handleEnd}
//         onMouseLeave={handleEnd}
//         onTouchStart={(e) => handleStart(e.touches[0].clientX)}
//         onTouchMove={(e) => handleMove(e.touches[0].clientX)}
//         onTouchEnd={handleEnd}
//       >
//         <div className="absolute right-[0%] top-[18px] h-[400px] w-[66%] overflow-hidden rounded-tr-[28px] rounded-br-[28px] opacity-55 transition-all duration-500">
//           <div className="ml-[-26px] h-full w-[calc(100%+26px)]">
//             <CategoryCard
//               item={categories[nextIndex]}
//               compact
//               className="pointer-events-none rounded-[28px]"
//               imageClassName="object-cover"
//             />
//           </div>
//         </div>

//         <div className="absolute left-0 top-0 z-20 h-[430px] w-[84%] overflow-hidden rounded-[28px] transition-all duration-500">
//           <CategoryCard
//             item={categories[currentIndex]}
//             className="rounded-[28px]"
//             imageClassName="object-cover"
//             contentClassName="pb-5"
//             titleClassName="text-[20px] leading-[1.15]"
//             subtitleClassName="mt-2 text-[10px] tracking-[0.18em]"
//           />
//         </div>
//       </div>

//       <div className="mt-4 flex items-center justify-center gap-2">
//         {categories.map((_, index) => (
//           <button
//             key={index}
//             type="button"
//             onClick={() => setCurrentIndex(index)}
//             className={`h-[7px] rounded-full transition-all duration-300 ${
//               index === currentIndex
//                 ? "w-7 bg-[#1f2340]"
//                 : "w-[7px] bg-[#cbd5e1]"
//             }`}
//             aria-label={`Go to category ${index + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// function CategoriesRow() {
//   return (
//     <div className="overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//       <div className="flex min-w-max gap-4 lg:gap-5">
//         {categories.map((item) => (
//           <div
//             key={item.slug}
//             className="w-[235px] flex-shrink-0 md:w-[250px] lg:w-[255px] xl:w-[260px]"
//           >
//             <div className="h-[360px] md:h-[390px] lg:h-[410px] xl:h-[430px] overflow-hidden rounded-[26px]">
//               <CategoryCard
//                 item={item}
//                 className="rounded-[26px]"
//                 contentClassName="pb-4"
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default function CategoriesSection() {
//   return (
//     <section className="py-6 sm:py-8 lg:py-10">
//       <div className="mx-auto max-w-[1350px] px-3 sm:px-4 md:px-5 lg:px-4">
//         <div className="mb-5 sm:mb-7 lg:mb-8">
//           <h1 className="text-[24px] font-bold text-[#1f2340] sm:text-[30px] lg:text-4xl">
//             Categories
//           </h1>

//           <p className="mt-3 max-w-[620px] text-[12px] leading-6 text-[#64748b] sm:text-sm sm:leading-7">
//             Explore admin collected business data across top categories. Users
//             can view, choose, and purchase verified datasets easily.
//           </p>
//         </div>

//         <div className="sm:hidden">
//           <MobileStackSlider />
//         </div>

//         <div className="hidden sm:block">
//           <CategoriesRow />
//         </div>
//       </div>
//     </section>
//   );
// }







import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Real Estate",
    subtitle: "PROPERTY, SALES",
    slug: "real-estate",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Hostels",
    subtitle: "ROOMS, STAY",
    slug: "hostels",
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Hospitals / Clinics",
    subtitle: "HEALTHCARE",
    slug: "hospitals",
    image:
      "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Overseas",
    subtitle: "ABROAD, CONSULTING",
    slug: "overseas",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Education Institutes",
    subtitle: "LEARNING, COURSES",
    slug: "education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
  },
];

const AUTO_DELAY = 3500;
const SWIPE_THRESHOLD = 45;

function getWrappedIndex(index) {
  return (index + categories.length) % categories.length;
}

function CategoryCard({
  item,
  compact = false,
  className = "",
  imageClassName = "",
  contentClassName = "",
  titleClassName = "",
  subtitleClassName = "",
}) {
  return (
    <Link
      to={`/category/${item.slug}`}
      className={`group block h-full w-full overflow-hidden rounded-[22px] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[#0f172a] shadow-[0_10px_26px_rgba(15,23,42,0.16)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_rgba(15,23,42,0.22)]">
        <img
          src={item.image}
          alt={item.title}
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.05] ${imageClassName}`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

        <div
          className={`absolute inset-x-0 bottom-0 z-10 ${
            compact ? "p-3" : "p-4 sm:p-5"
          } ${contentClassName}`}
        >
          <h3
            className={`text-left font-semibold text-white ${
              compact
                ? "line-clamp-2 text-[12px] leading-4"
                : "line-clamp-2 text-[14px] leading-5 sm:text-[15px] md:text-[16px] lg:text-[14px] xl:text-[15px]"
            } ${titleClassName}`}
          >
            {item.title}
          </h3>

          <p
            className={`mt-1 text-left font-semibold uppercase tracking-[0.16em] text-white/85 ${
              compact ? "text-[7px]" : "text-[8px] sm:text-[9px] md:text-[10px]"
            } ${subtitleClassName}`}
          >
            {item.subtitle}
          </p>
        </div>
      </div>
    </Link>
  );
}

function MobileStackSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const timerRef = useRef(null);
  const startXRef = useRef(0);
  const diffXRef = useRef(0);
  const draggingRef = useRef(false);

  const nextIndex = getWrappedIndex(currentIndex + 1);
  const thirdIndex = getWrappedIndex(currentIndex + 2);

  const clearAutoTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const scheduleNext = () => {
    clearAutoTimer();
    timerRef.current = setTimeout(() => {
      setCurrentIndex((prev) => getWrappedIndex(prev + 1));
    }, AUTO_DELAY);
  };

  useEffect(() => {
    scheduleNext();
    return () => clearAutoTimer();
  }, [currentIndex]);

  const goNext = () => {
    setCurrentIndex((prev) => getWrappedIndex(prev + 1));
  };

  const goPrev = () => {
    setCurrentIndex((prev) => getWrappedIndex(prev - 1));
  };

  const handleStart = (clientX) => {
    draggingRef.current = true;
    startXRef.current = clientX;
    diffXRef.current = 0;
    clearAutoTimer();
  };

  const handleMove = (clientX) => {
    if (!draggingRef.current) return;
    diffXRef.current = clientX - startXRef.current;
  };

  const handleEnd = () => {
    if (!draggingRef.current) return;

    draggingRef.current = false;

    if (diffXRef.current <= -SWIPE_THRESHOLD) {
      goNext();
      return;
    }

    if (diffXRef.current >= SWIPE_THRESHOLD) {
      goPrev();
      return;
    }

    scheduleNext();
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaY) < 8 && Math.abs(e.deltaX) < 8) return;

    clearAutoTimer();

    if (e.deltaY > 0 || e.deltaX > 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[330px]">
      <div
        className="relative h-[360px] w-full overflow-hidden"
        onWheel={handleWheel}
        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
      >
        <div className="absolute right-0 top-[22px] z-0 h-[292px] w-[82%] overflow-hidden rounded-[22px] opacity-25">
          <CategoryCard
            item={categories[thirdIndex]}
            compact
            className="pointer-events-none rounded-[22px]"
            contentClassName="pb-3"
            titleClassName="text-[11px] leading-4"
            subtitleClassName="text-[7px]"
          />
        </div>

        <div className="absolute right-[10px] top-[12px] z-10 h-[308px] w-[86%] overflow-hidden rounded-[22px] opacity-55">
          <CategoryCard
            item={categories[nextIndex]}
            compact
            className="pointer-events-none rounded-[22px]"
            contentClassName="pb-4"
            titleClassName="text-[12px] leading-4"
            subtitleClassName="text-[7px]"
          />
        </div>

        <div className="absolute left-0 top-0 z-20 h-[326px] w-[92%] overflow-hidden rounded-[22px]">
          <CategoryCard
            item={categories[currentIndex]}
            className="rounded-[22px]"
            contentClassName="pb-5"
            titleClassName="text-[18px] leading-[1.15]"
            subtitleClassName="mt-2 text-[10px] tracking-[0.18em]"
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2">
        {categories.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentIndex(index)}
            className={`h-[7px] rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-7 bg-[#1f2340]"
                : "w-[7px] bg-[#cbd5e1]"
            }`}
            aria-label={`Go to category ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function CategoriesRow() {
  return (
    <div className="overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:overflow-x-visible">
      <div className="flex min-w-max gap-4 md:gap-5 lg:min-w-0 lg:w-full lg:gap-4 xl:gap-5">
        {categories.map((item) => (
          <div
            key={item.slug}
            className="w-[190px] flex-shrink-0 sm:w-[205px] md:w-[220px] lg:w-1/5 lg:flex-shrink lg:min-w-0"
          >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[22px]">
              <CategoryCard
                item={item}
                className="rounded-[22px]"
                contentClassName="pb-4 sm:pb-5"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CategoriesSection() {
  return (
    <section className="py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1350px] px-4 sm:px-5 md:px-6 lg:px-4 xl:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:gap-4 lg:mb-10">
          <div className="inline-flex w-fit items-center rounded-full bg-[#eef2ff] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4338ca] sm:text-[12px]">
            Explore Categories
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-[24px] font-bold leading-tight text-[#1f2340] sm:text-[30px] lg:text-[38px]">
                Categories
              </h1>

              <p className="mt-2 max-w-[680px] text-[13px] leading-6 text-[#64748b] sm:text-[14px] sm:leading-7 lg:text-[15px]">
                Explore admin collected business data across top categories.
                Users can view, choose, and purchase verified datasets easily.
              </p>
            </div>

            <p className="hidden text-[13px] font-medium text-[#475569] sm:block lg:hidden">
              Scroll to explore all categories
            </p>
          </div>
        </div>

        <div className="rounded-[28px] bg-gradient-to-b from-[#f8fafc] to-white p-3 shadow-[0_10px_35px_rgba(15,23,42,0.06)] sm:p-4 md:p-5 lg:p-5">
          <div className="sm:hidden">
            <MobileStackSlider />
          </div>

          <div className="hidden sm:block">
            <CategoriesRow />
          </div>
        </div>
      </div>
    </section>
  );
}