// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { ChevronLeft, ChevronRight, Star } from "lucide-react";
// import { saleItems } from "../data/categoryDetails";

// function SaleCard({ item, onClick }) {
//   return (
//     <div onClick={onClick} className="group cursor-pointer">
//       <div className="overflow-hidden rounded-[18px] bg-white">
//         <div className="relative overflow-hidden rounded-[16px] bg-slate-100">
//           <span className="absolute left-3 top-3 z-10 rounded-full bg-[#ff8a00] px-3 py-1 text-[11px] font-bold leading-none text-white shadow-sm">
//             {item.discount || "50%"}
//           </span>

//           {item.image ? (
//             <img
//               src={item.image}
//               alt={item.title}
//               className="h-[250px] w-full rounded-[16px] object-cover transition duration-500 group-hover:scale-105"
//             />
//           ) : (
//             <div className="flex h-[250px] w-full items-center justify-center rounded-[16px] bg-slate-100 text-sm font-semibold text-slate-500">
//               No Image
//             </div>
//           )}
//         </div>

//         <div className="px-3 pb-1 pt-3">
//           <h3 className="line-clamp-1 text-center text-[15px] font-bold leading-5 text-[#0f1535]">
//             {item.title}
//           </h3>

//           <p className="mt-1 line-clamp-1 text-center text-[11px] font-medium uppercase tracking-[0.04em] text-slate-500">
//             {item.category}
//           </p>

//           <div className="mt-2 flex items-center justify-center gap-1">
//             <Star size={13} className="fill-[#ff8a00] text-[#ff8a00]" />
//             <span className="text-[12px] font-semibold text-slate-700">
//               {item.rating || "4.5"}
//             </span>
//           </div>

//           <div className="mt-2 flex items-center justify-center gap-2">
//             <span className="text-[15px] font-extrabold text-[#0f1535]">
//               ₹ {item.price}
//             </span>

//             {item.oldPrice ? (
//               <span className="text-[12px] font-medium text-slate-400 line-through">
//                 ₹ {item.oldPrice}
//               </span>
//             ) : null}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function DatabaseOnSaleSection() {
//   const navigate = useNavigate();
//   const sectionRef = useRef(null);

//   const [startIndex, setStartIndex] = useState(0);
//   const [visibleCount, setVisibleCount] = useState(5);

//   useEffect(() => {
//     const updateVisibleCount = () => {
//       if (window.innerWidth >= 1280) {
//         setVisibleCount(6);
//       } else if (window.innerWidth >= 1024) {
//         setVisibleCount(5);
//       } else if (window.innerWidth >= 768) {
//         setVisibleCount(3);
//       } else if (window.innerWidth >= 640) {
//         setVisibleCount(2);
//       } else {
//         setVisibleCount(1);
//       }
//     };

//     updateVisibleCount();
//     window.addEventListener("resize", updateVisibleCount);

//     return () => window.removeEventListener("resize", updateVisibleCount);
//   }, []);

//   useEffect(() => {
//     const maxStart = Math.max(0, saleItems.length - visibleCount);
//     if (startIndex > maxStart) {
//       setStartIndex(maxStart);
//     }
//   }, [startIndex, visibleCount]);

//   const totalSlides = Math.max(1, saleItems.length - visibleCount + 1);
//   const canGoPrev = startIndex > 0;
//   const canGoNext = startIndex < saleItems.length - visibleCount;

//   const handlePrev = () => {
//     if (!canGoPrev) return;
//     setStartIndex((prev) => prev - 1);
//   };

//   const handleNext = () => {
//     if (!canGoNext) return;
//     setStartIndex((prev) => prev + 1);
//   };

//   const handleCardClick = (item) => {
//     if (!item?.slug) return;

//     navigate(`/dataset/${item.slug}`, {
//       state: { source: "database-on-sale" },
//     });
//   };

//   useEffect(() => {
//     const element = sectionRef.current;
//     if (!element) return;
  
//     let isScrolling = false;
//     let wheelAccumulator = 0;
  
//     const handleWheel = (e) => {
//       const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  
//       if (isScrolling) {
//         e.preventDefault();
//         return;
//       }
  
//       wheelAccumulator += delta;
  
//       const threshold = 40;
  
//       if (wheelAccumulator > threshold && canGoNext) {
//         e.preventDefault();
//         isScrolling = true;
//         wheelAccumulator = 0;
//         setStartIndex((prev) => prev + 1);
  
//         setTimeout(() => {
//           isScrolling = false;
//         }, 700);
//       } else if (wheelAccumulator < -threshold && canGoPrev) {
//         e.preventDefault();
//         isScrolling = true;
//         wheelAccumulator = 0;
//         setStartIndex((prev) => prev - 1);
  
//         setTimeout(() => {
//           isScrolling = false;
//         }, 700);
//       }
//     };
  
//     element.addEventListener("wheel", handleWheel, { passive: false });
  
//     return () => {
//       element.removeEventListener("wheel", handleWheel);
//     };
//   }, [canGoPrev, canGoNext]);
//   if (!saleItems?.length) return null;

//   return (
//     <section
//       id="database-on-sale-section"
//       ref={sectionRef}
//       className="mt-16 w-full bg-white py-6"
//     >
//       <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
//         <div className="mb-8 flex items-center justify-between gap-4">
//           <div>
//             <h2 className="text-[30px] font-extrabold text-[#0f1535] md:text-[34px]">
//               Database on Sale
//             </h2>
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={handlePrev}
//               disabled={!canGoPrev}
//               className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
//                 canGoPrev
//                   ? "bg-green-100 text-green-700 hover:bg-green-200"
//                   : "cursor-not-allowed bg-slate-100 text-slate-300"
//               }`}
//             >
//               <ChevronLeft size={16} />
//             </button>

//             <button
//               type="button"
//               onClick={handleNext}
//               disabled={!canGoNext}
//               className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
//                 canGoNext
//                   ? "bg-green-100 text-green-700 hover:bg-green-200"
//                   : "cursor-not-allowed bg-slate-100 text-slate-300"
//               }`}
//             >
//               <ChevronRight size={16} />
//             </button>
//           </div>
//         </div>

//         <div className="overflow-hidden">
//           <div
//             className="flex transition-transform duration-500 ease-in-out"
//             style={{
//               transform: `translateX(-${startIndex * (100 / visibleCount)}%)`,
//             }}
//           >
//             {saleItems.map((item, index) => (
//               <div
//                 key={item.id || item.slug || index}
//                 className="shrink-0 px-3"
//                 style={{ width: `${100 / visibleCount}%` }}
//               >
//                 <SaleCard item={item} onClick={() => handleCardClick(item)} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {totalSlides > 1 ? (
//           <div className="mt-6 flex items-center justify-center gap-2">
//             {Array.from({ length: totalSlides }).map((_, index) => (
//               <button
//                 key={index}
//                 type="button"
//                 onClick={() => setStartIndex(index)}
//                 className={`h-2.5 rounded-full transition ${
//                   startIndex === index
//                     ? "w-7 bg-green-600"
//                     : "w-2.5 bg-green-100 hover:bg-green-200"
//                 }`}
//               />
//             ))}
//           </div>
//         ) : null}
//       </div>
//     </section>
//   );
// }



// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { ChevronLeft, ChevronRight, Star } from "lucide-react";
// import { saleItems } from "../data/categoryDetails";

// function SaleCard({ item, onClick }) {
//   return (
//     <div onClick={onClick} className="group cursor-pointer">
//       <div className="overflow-hidden rounded-[18px] bg-white">
//         <div className="relative overflow-hidden rounded-[16px] bg-slate-100">
//           <span className="absolute left-3 top-3 z-10 rounded-full bg-[#ff8a00] px-3 py-1 text-[11px] font-bold leading-none text-white shadow-sm">
//             {item.discount || "50%"}
//           </span>

//           {item.image ? (
//             <img
//               src={item.image}
//               alt={item.title}
//               className="h-[250px] w-full rounded-[16px] object-cover transition duration-500 group-hover:scale-105"
//             />
//           ) : (
//             <div className="flex h-[250px] w-full items-center justify-center rounded-[16px] bg-slate-100 text-sm font-semibold text-slate-500">
//               No Image
//             </div>
//           )}
//         </div>

//         <div className="px-3 pb-1 pt-3">
//           <h3 className="line-clamp-1 text-center text-[15px] font-bold leading-5 text-[#0f1535]">
//             {item.title}
//           </h3>

//           <p className="mt-1 line-clamp-1 text-center text-[11px] font-medium uppercase tracking-[0.04em] text-slate-500">
//             {item.category}
//           </p>

//           <div className="mt-2 flex items-center justify-center gap-1">
//             <Star size={13} className="fill-[#ff8a00] text-[#ff8a00]" />
//             <span className="text-[12px] font-semibold text-slate-700">
//               {item.rating || "4.5"}
//             </span>
//           </div>

//           <div className="mt-2 flex items-center justify-center gap-2">
//             <span className="text-[15px] font-extrabold text-[#0f1535]">
//               ₹ {item.price}
//             </span>

//             {item.oldPrice ? (
//               <span className="text-[12px] font-medium text-slate-400 line-through">
//                 ₹ {item.oldPrice}
//               </span>
//             ) : null}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function DatabaseOnSaleSection() {
//   const navigate = useNavigate();
//   const sectionRef = useRef(null);

//   const [startIndex, setStartIndex] = useState(0);
//   const [visibleCount, setVisibleCount] = useState(5);

//   useEffect(() => {
//     const updateVisibleCount = () => {
//       if (window.innerWidth >= 1280) {
//         setVisibleCount(6);
//       } else if (window.innerWidth >= 1024) {
//         setVisibleCount(5);
//       } else if (window.innerWidth >= 768) {
//         setVisibleCount(3);
//       } else if (window.innerWidth >= 640) {
//         setVisibleCount(2);
//       } else {
//         setVisibleCount(1);
//       }
//     };

//     updateVisibleCount();
//     window.addEventListener("resize", updateVisibleCount);

//     return () => window.removeEventListener("resize", updateVisibleCount);
//   }, []);

//   useEffect(() => {
//     const maxStart = Math.max(0, saleItems.length - visibleCount);
//     if (startIndex > maxStart) {
//       setStartIndex(maxStart);
//     }
//   }, [startIndex, visibleCount]);

//   const totalSlides = Math.max(1, saleItems.length - visibleCount + 1);
//   const canGoPrev = startIndex > 0;
//   const canGoNext = startIndex < saleItems.length - visibleCount;

//   const handlePrev = () => {
//     if (!canGoPrev) return;
//     setStartIndex((prev) => prev - 1);
//   };

//   const handleNext = () => {
//     if (!canGoNext) return;
//     setStartIndex((prev) => prev + 1);
//   };

//   const handleCardClick = (item) => {
//     if (!item?.slug) return;

//     navigate(`/dataset/${item.slug}`, {
//       state: { source: "database-on-sale" },
//     });
//   };

//   useEffect(() => {
//     const element = sectionRef.current;
//     if (!element) return;

//     let isScrolling = false;
//     let wheelAccumulator = 0;

//     const handleWheel = (e) => {
//       const isHorizontalScroll =
//         Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;

//       if (!isHorizontalScroll) {
//         return;
//       }

//       if (isScrolling) {
//         e.preventDefault();
//         return;
//       }

//       const delta = e.shiftKey ? e.deltaY : e.deltaX;
//       wheelAccumulator += delta;

//       const threshold = 40;

//       if (wheelAccumulator > threshold && canGoNext) {
//         e.preventDefault();
//         isScrolling = true;
//         wheelAccumulator = 0;

//         setStartIndex((prev) => prev + 1);

//         setTimeout(() => {
//           isScrolling = false;
//         }, 500);
//       } else if (wheelAccumulator < -threshold && canGoPrev) {
//         e.preventDefault();
//         isScrolling = true;
//         wheelAccumulator = 0;

//         setStartIndex((prev) => prev - 1);

//         setTimeout(() => {
//           isScrolling = false;
//         }, 500);
//       }
//     };

//     element.addEventListener("wheel", handleWheel, { passive: false });

//     return () => {
//       element.removeEventListener("wheel", handleWheel);
//     };
//   }, [canGoPrev, canGoNext]);

//   if (!saleItems?.length) return null;

//   return (
//     <section
//       id="database-on-sale-section"
//       ref={sectionRef}
//       className="mt-16 w-full bg-white py-6"
//     >
//       <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
//         <div className="mb-8 flex items-center justify-between gap-4">
//           <div>
//             <h2 className="text-[30px] font-extrabold text-[#0f1535] md:text-[34px]">
//               Database on Sale
//             </h2>
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={handlePrev}
//               disabled={!canGoPrev}
//               className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
//                 canGoPrev
//                   ? "bg-green-100 text-green-700 hover:bg-green-200"
//                   : "cursor-not-allowed bg-slate-100 text-slate-300"
//               }`}
//             >
//               <ChevronLeft size={16} />
//             </button>

//             <button
//               type="button"
//               onClick={handleNext}
//               disabled={!canGoNext}
//               className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
//                 canGoNext
//                   ? "bg-green-100 text-green-700 hover:bg-green-200"
//                   : "cursor-not-allowed bg-slate-100 text-slate-300"
//               }`}
//             >
//               <ChevronRight size={16} />
//             </button>
//           </div>
//         </div>

//         <div className="overflow-hidden">
//           <div
//             className="flex transition-transform duration-500 ease-in-out"
//             style={{
//               transform: `translateX(-${startIndex * (100 / visibleCount)}%)`,
//             }}
//           >
//             {saleItems.map((item, index) => (
//               <div
//                 key={item.id || item.slug || index}
//                 className="shrink-0 px-3"
//                 style={{ width: `${100 / visibleCount}%` }}
//               >
//                 <SaleCard item={item} onClick={() => handleCardClick(item)} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {totalSlides > 1 ? (
//           <div className="mt-6 flex items-center justify-center gap-2">
//             {Array.from({ length: totalSlides }).map((_, index) => (
//               <button
//                 key={index}
//                 type="button"
//                 onClick={() => setStartIndex(index)}
//                 className={`h-2.5 rounded-full transition ${
//                   startIndex === index
//                     ? "w-7 bg-green-600"
//                     : "w-2.5 bg-green-100 hover:bg-green-200"
//                 }`}
//               />
//             ))}
//           </div>
//         ) : null}
//       </div>
//     </section>
//   );
// }





import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { saleItems } from "../data/categoryDetails";

function getSafeItems(items, count, start = 0) {
  if (!items?.length) return [];
  return Array.from({ length: count }).map(
    (_, index) => items[(start + index) % items.length]
  );
}

function DesktopSaleCard({ item, onClick }) {
  return (
    <div onClick={onClick} className="group h-full cursor-pointer">
      <div className="h-full overflow-hidden rounded-[18px] border border-slate-100 bg-white shadow-sm transition duration-300 hover:shadow-md">
        <div className="relative overflow-hidden rounded-[16px] bg-slate-100">
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-[#ff8a00] px-2.5 py-1 text-[10px] font-bold leading-none text-white shadow-sm sm:left-3 sm:top-3 sm:px-3 sm:text-[11px]">
            {item.discount || "50%"}
          </span>

          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              className="h-[210px] w-full rounded-[16px] object-cover transition duration-500 group-hover:scale-105 sm:h-[220px] md:h-[230px] lg:h-[240px] xl:h-[250px]"
            />
          ) : (
            <div className="flex h-[210px] w-full items-center justify-center rounded-[16px] bg-slate-100 text-sm font-semibold text-slate-500 sm:h-[220px] md:h-[230px] lg:h-[240px] xl:h-[250px]">
              No Image
            </div>
          )}
        </div>

        <div className="px-3 pb-3 pt-3 sm:px-3.5">
          <h3 className="line-clamp-1 text-center text-[14px] font-bold leading-5 text-[#0f1535] sm:text-[15px]">
            {item.title}
          </h3>

          <p className="mt-1 line-clamp-1 text-center text-[10px] font-medium uppercase tracking-[0.04em] text-slate-500 sm:text-[11px]">
            {item.category}
          </p>

          <div className="mt-2 flex items-center justify-center gap-1">
            <Star size={13} className="fill-[#ff8a00] text-[#ff8a00]" />
            <span className="text-[12px] font-semibold text-slate-700">
              {item.rating || "4.5"}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="text-[15px] font-extrabold text-[#0f1535] sm:text-[16px]">
              ₹ {item.price}
            </span>

            {item.oldPrice ? (
              <span className="text-[11px] font-medium text-slate-400 line-through sm:text-[12px]">
                ₹ {item.oldPrice}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobilePosterCard({ item, onClick }) {
  return (
    <div onClick={onClick} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-[14px] bg-slate-200 aspect-[0.68]">
        <span className="absolute left-2 top-2 z-10 rounded-full bg-[#ff8a00] px-2 py-1 text-[9px] font-bold leading-none text-white shadow">
          {item.discount || "50%"}
        </span>

        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-200 text-sm font-semibold text-slate-500">
            No Image
          </div>
        )}
      </div>

      <div className="pt-2">
        <h3 className="line-clamp-2 text-[11px] font-semibold leading-4 text-[#0f1535]">
          {item.title}
        </h3>

        <p className="mt-1 line-clamp-1 text-[8px] font-medium uppercase tracking-[0.06em] text-slate-500">
          {item.category}
        </p>

        <div className="mt-1 flex items-center gap-2">
          <span className="text-[10px] font-bold text-[#0f1535]">
            ₹ {item.price}
          </span>
          {item.oldPrice ? (
            <span className="text-[8px] font-medium text-slate-400 line-through">
              ₹ {item.oldPrice}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function MobileOnlySaleSection({ items, onCardClick }) {
  const rowItems = getSafeItems(items, Math.max(8, items.length), 0);

  return (
    <section className="mt-8 w-full py-3 lg:hidden">
      <div className="mx-auto w-full max-w-[1320px]">
        <h3 className="mb-4 px-4 text-[20px] font-extrabold leading-none text-[#0f1535]">
          Popular in Database Sale
        </h3>

        <div className="overflow-x-auto pl-4 pr-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max gap-2.5 pr-4">
            {rowItems.map((item, index) => (
              <div
                key={item.id || item.slug || index}
                className="w-[30.5vw] min-w-[108px] max-w-[124px] shrink-0"
              >
                <MobilePosterCard
                  item={item}
                  onClick={() => onCardClick(item)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DatabaseOnSaleSection() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);

  const touchStartXRef = useRef(0);
  const touchDeltaXRef = useRef(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1536) {
        setVisibleCount(6);
      } else if (window.innerWidth >= 1280) {
        setVisibleCount(5);
      } else if (window.innerWidth >= 1024) {
        setVisibleCount(4);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    const maxStart = Math.max(0, saleItems.length - visibleCount);
    if (startIndex > maxStart) {
      setStartIndex(maxStart);
    }
  }, [startIndex, visibleCount]);

  const totalSlides = Math.max(1, saleItems.length - visibleCount + 1);
  const canGoPrev = startIndex > 0;
  const canGoNext = startIndex < saleItems.length - visibleCount;

  const sliderPaddingClass = useMemo(() => {
    if (visibleCount === 1) return "px-1";
    if (visibleCount === 2) return "px-2";
    return "px-3";
  }, [visibleCount]);

  const handlePrev = () => {
    if (!canGoPrev) return;
    setStartIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (!canGoNext) return;
    setStartIndex((prev) => prev + 1);
  };

  const handleCardClick = (item) => {
    if (!item?.slug) return;

    navigate(`/dataset/${item.slug}`, {
      state: { source: "database-on-sale" },
    });
  };

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    let isScrolling = false;
    let wheelAccumulator = 0;

    const handleWheel = (e) => {
      if (window.innerWidth < 768) return;

      const isHorizontalScroll =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;

      if (!isHorizontalScroll) return;

      if (isScrolling) {
        e.preventDefault();
        return;
      }

      const delta = e.shiftKey ? e.deltaY : e.deltaX;
      wheelAccumulator += delta;

      const threshold = 40;

      if (wheelAccumulator > threshold && canGoNext) {
        e.preventDefault();
        isScrolling = true;
        wheelAccumulator = 0;

        setStartIndex((prev) => prev + 1);

        setTimeout(() => {
          isScrolling = false;
        }, 420);
      } else if (wheelAccumulator < -threshold && canGoPrev) {
        e.preventDefault();
        isScrolling = true;
        wheelAccumulator = 0;

        setStartIndex((prev) => prev - 1);

        setTimeout(() => {
          isScrolling = false;
        }, 420);
      }
    };

    element.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      element.removeEventListener("wheel", handleWheel);
    };
  }, [canGoPrev, canGoNext]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchDeltaXRef.current = 0;
  };

  const handleTouchMove = (e) => {
    touchDeltaXRef.current = e.touches[0].clientX - touchStartXRef.current;
  };

  const handleTouchEnd = () => {
    if (touchDeltaXRef.current < -50 && canGoNext) {
      setStartIndex((prev) => prev + 1);
    } else if (touchDeltaXRef.current > 50 && canGoPrev) {
      setStartIndex((prev) => prev - 1);
    }
  };

  if (!saleItems?.length) return null;

  return (
    <>
      <MobileOnlySaleSection items={saleItems} onCardClick={handleCardClick} />

      <section
        id="database-on-sale-section"
        ref={sectionRef}
        className="mt-10 hidden w-full bg-white py-5 sm:mt-12 sm:py-6 lg:mt-16 lg:block"
      >
        <div className="mx-auto w-full max-w-[1320px] px-3 sm:px-5 lg:px-8">
          <div className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between lg:mb-8">
            <div>
              <h2 className="text-[24px] font-extrabold text-[#0f1535] sm:text-[28px] md:text-[32px] lg:text-[34px]">
                Database on Sale
              </h2>
              <p className="mt-1 text-[12px] text-slate-500 sm:text-[13px]">
                Explore discounted verified datasets across categories.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canGoPrev}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition sm:h-10 sm:w-10 ${
                  canGoPrev
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "cursor-not-allowed bg-slate-100 text-slate-300"
                }`}
                aria-label="Previous sale items"
              >
                <ChevronLeft size={16} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canGoNext}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition sm:h-10 sm:w-10 ${
                  canGoNext
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "cursor-not-allowed bg-slate-100 text-slate-300"
                }`}
                aria-label="Next sale items"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${startIndex * (100 / visibleCount)}%)`,
              }}
            >
              {saleItems.map((item, index) => (
                <div
                  key={item.id || item.slug || index}
                  className={`shrink-0 ${sliderPaddingClass}`}
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <DesktopSaleCard
                    item={item}
                    onClick={() => handleCardClick(item)}
                  />
                </div>
              ))}
            </div>
          </div>

          {totalSlides > 1 ? (
            <div className="mt-5 flex items-center justify-center gap-2 sm:mt-6">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setStartIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition ${
                    startIndex === index
                      ? "w-7 bg-green-600"
                      : "w-2.5 bg-green-100 hover:bg-green-200"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}