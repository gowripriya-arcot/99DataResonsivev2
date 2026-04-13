
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToCart, isInCart, removeFromCart } from "../utils/cart";

const offers = [
  {
    id: 1,
    slug: "premium-villas",
    title: "Premium Villas",
    category: "Real Estate",
    tags: ["PROPERTY", "SALES", "HOMES"],
    description:
      "Explore premium villas and trusted property deals in prime locations.Explore premium villas and trusted property deals in prime locations.",
    provider: "Urban Nest Realty",
    price: "18999",
    oldPrice: "24999",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
    highlighted: false,
  },
  {
    id: 2,
    slug: "fine-dining-deals",
    title: "Fine Dining Deals",
    category: "Restaurants",
    tags: ["FOOD", "DINING", "OFFERS"],
    description:
      "Discover top restaurants and exclusive meal packages.Explore premium villas and trusted property deals in prime locations.",
    provider: "Royal Table",
    price: "999",
    oldPrice: "1499",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b",
    highlighted: true,
  },
  {
    id: 3,
    slug: "health-packages",
    title: "Health Packages",
    category: "Hospitals",
    tags: ["HEALTHCARE", "CARE"],
    description:
      "Access reliable hospitals and quality treatment services.Explore premium villas and trusted property deals in prime locations.",
    provider: "City Care",
    price: "2499",
    oldPrice: "3299",
    image:
      "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc",
    highlighted: false,
  },
  {
    id: 4,
    slug: "luxury-rooms",
    title: "Luxury Rooms",
    category: "Hotels",
    tags: ["STAY", "ROOMS"],
    description:
      "Book elegant rooms with modern facilities.Explore premium villas and trusted property deals in prime locations.",
    provider: "Grand Horizon",
    price: "3999",
    oldPrice: "5200",
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    highlighted: false,
  },
  {
    id: 5,
    slug: "skill-courses",
    title: "Skill Courses",
    category: "Education",
    tags: ["LEARNING", "COURSES"],
    description:
      "Professional learning programs for career growth.Explore premium villas and trusted property deals in prime locations.",
    provider: "Bright Academy",
    price: "4499",
    oldPrice: "6000",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    highlighted: false,
  },
];

function SpecialOffersSection() {
  const navigate = useNavigate();

  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [cartVersion, setCartVersion] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  useEffect(() => {
    const syncCart = () => {
      setCartVersion((prev) => prev + 1);
    };

    window.addEventListener("cartUpdated", syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener("cartUpdated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const maxStartIndex = useMemo(
    () => Math.max(offers.length - visibleCount, 0),
    [visibleCount]
  );

  useEffect(() => {
    setStartIndex((prev) => Math.min(prev, maxStartIndex));
  }, [maxStartIndex]);

  const cardWidth = 100 / visibleCount;

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(prev + 1, maxStartIndex));
  };

  const handleImageClick = (offer) => {
    navigate(`/dataset/${offer.slug}`, {
      state: { source: "database-on-sale" },
    });
  };

  const handleCartToggle = (e, offer) => {
    e.stopPropagation();

    const alreadyInCart = isInCart(offer.slug);

    if (alreadyInCart) {
      removeFromCart(offer.slug);
      setCartVersion((prev) => prev + 1);
      return;
    }

    const productData = {
      slug: offer.slug,
      id: offer.slug,
      title: offer.title,
      heroImage: offer.image,
      image: offer.image,
      price: Number(offer.price),
      oldPrice: offer.oldPrice ? Number(offer.oldPrice) : null,
      category: offer.category,
      quantity: 1,
      location: "Not selected",
      selectedCities: [],
    };

    addToCart(productData);
    setCartVersion((prev) => prev + 1);
  };

  return (
    <section className="w-full bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-4">
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="text-3xl font-semibold text-[#151d3b] sm:text-4xl">
            Special Offers
          </h2>

          <p className="mx-auto mt-3 max-w-[620px] text-sm text-slate-500">
            Discover curated offers across categories with trusted services.
          </p>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(-${startIndex * cardWidth}%)`,
            }}
          >
            {offers.map((offer) => {
              const added = isInCart(offer.slug);

              return (
                <div
                  key={`${offer.id}-${cartVersion}`}
                  className="flex-shrink-0 px-2 sm:px-3 lg:px-4"
                  style={{ width: `${cardWidth}%` }}
                >
                  <div
                    className={`flex h-full flex-col rounded-xl border bg-white transition hover:-translate-y-1 ${
                      offer.highlighted
                        ? "shadow-lg"
                        : "shadow-sm hover:shadow-md"
                    }`}
                  >
                    <div
                      className="h-[220px] w-full cursor-pointer overflow-hidden rounded-t-xl sm:h-[240px] lg:h-[260px]"
                      onClick={() => handleImageClick(offer)}
                    >
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex min-h-[250px] flex-1 flex-col justify-between p-4 sm:min-h-[260px] sm:p-5">
                      <div>
                        <p className="text-[10px] font-semibold uppercase text-green-600">
                          {offer.category}
                        </p>

                        <h3 className="mt-2 text-base font-semibold text-[#151d3b] sm:text-lg">
                          {offer.title}
                        </h3>

                        <div className="mt-2 flex flex-wrap gap-1">
                          {offer.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-green-100 px-2 py-1 text-[9px] text-green-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <p className="mt-3 text-xs leading-5 text-slate-500 sm:text-[13px]">
                          {offer.description}
                        </p>

                        <p className="mt-3 text-xs font-semibold text-[#151d3b] sm:text-sm">
                          {offer.provider}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={(e) => handleCartToggle(e, offer)}
                          className={`rounded px-4 py-2 text-xs text-white transition sm:text-sm ${
                            added
                              ? "bg-[#03a685] hover:bg-[#028e72]"
                              : "bg-green-600 hover:bg-green-700"
                          }`}
                        >
                          {added ? "Remove" : "Add to cart"}
                        </button>

                        <div className="text-right">
                          <span className="text-sm font-semibold text-[#151d3b] sm:text-base">
                            ₹{Number(offer.price).toLocaleString("en-IN")}
                          </span>
                          <span className="ml-2 text-xs text-gray-400 line-through sm:text-sm">
                            ₹{Number(offer.oldPrice).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            className={`flex h-9 w-9 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${
              startIndex === 0
                ? "border-gray-200 text-gray-300"
                : "border-green-200 text-green-600 hover:bg-green-50"
            }`}
          >
            ←
          </button>

          <button
            onClick={handleNext}
            disabled={startIndex === maxStartIndex}
            className={`flex h-9 w-9 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${
              startIndex === maxStartIndex
                ? "border-gray-200 text-gray-300"
                : "border-green-200 text-green-600 hover:bg-green-50"
            }`}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

export default SpecialOffersSection;




// import React, { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { addToCart, isInCart, removeFromCart } from "../utils/cart";
// import { getSpecialOffers } from "../api/datasetsApi";

// function SpecialOffersSection() {
//   const navigate = useNavigate();

//   const [offers, setOffers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [startIndex, setStartIndex] = useState(0);
//   const [visibleCount, setVisibleCount] = useState(3);
//   const [cartVersion, setCartVersion] = useState(0);

//   useEffect(() => {
//     let mounted = true;

//     async function loadOffers() {
//       try {
//         setLoading(true);
//         const data = await getSpecialOffers();
//         if (mounted) {
//           setOffers(Array.isArray(data) ? data : []);
//         }
//       } catch (error) {
//         console.error("Failed to load special offers:", error);
//         if (mounted) {
//           setOffers([]);
//         }
//       } finally {
//         if (mounted) {
//           setLoading(false);
//         }
//       }
//     }

//     loadOffers();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   useEffect(() => {
//     const updateVisibleCount = () => {
//       if (window.innerWidth < 640) {
//         setVisibleCount(1);
//       } else if (window.innerWidth < 1024) {
//         setVisibleCount(2);
//       } else {
//         setVisibleCount(3);
//       }
//     };

//     updateVisibleCount();
//     window.addEventListener("resize", updateVisibleCount);

//     return () => {
//       window.removeEventListener("resize", updateVisibleCount);
//     };
//   }, []);

//   useEffect(() => {
//     const syncCart = () => {
//       setCartVersion((prev) => prev + 1);
//     };

//     window.addEventListener("cartUpdated", syncCart);
//     window.addEventListener("storage", syncCart);

//     return () => {
//       window.removeEventListener("cartUpdated", syncCart);
//       window.removeEventListener("storage", syncCart);
//     };
//   }, []);

//   const maxStartIndex = useMemo(
//     () => Math.max(offers.length - visibleCount, 0),
//     [offers.length, visibleCount]
//   );

//   useEffect(() => {
//     setStartIndex((prev) => Math.min(prev, maxStartIndex));
//   }, [maxStartIndex]);

//   const cardWidth = 100 / visibleCount;

//   const handlePrev = () => {
//     setStartIndex((prev) => Math.max(prev - 1, 0));
//   };

//   const handleNext = () => {
//     setStartIndex((prev) => Math.min(prev + 1, maxStartIndex));
//   };

//   const handleImageClick = (offer) => {
//     navigate(`/dataset/${offer.slug}`, {
//       state: { source: "database-on-sale" },
//     });
//   };

//   const handleCartToggle = (e, offer) => {
//     e.stopPropagation();

//     const alreadyInCart = isInCart(offer.slug);

//     if (alreadyInCart) {
//       removeFromCart(offer.slug);
//       setCartVersion((prev) => prev + 1);
//       return;
//     }

//     const productData = {
//       slug: offer.slug,
//       id: offer.slug,
//       title: offer.title,
//       heroImage: offer.image,
//       image: offer.image,
//       price: Number(offer.price),
//       oldPrice: offer.oldPrice ? Number(offer.oldPrice) : null,
//       category: offer.category,
//       quantity: 1,
//       location: "Not selected",
//       selectedCities: [],
//     };

//     addToCart(productData);
//     setCartVersion((prev) => prev + 1);
//   };

//   if (loading) {
//     return (
//       <section className="w-full bg-white py-12 sm:py-14 lg:py-16">
//         <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-4">
//           <div className="mb-8 text-center sm:mb-10">
//             <h2 className="text-3xl font-semibold text-[#151d3b] sm:text-4xl">
//               Special Offers
//             </h2>
//             <p className="mx-auto mt-3 max-w-[620px] text-sm text-slate-500">
//               Loading offers...
//             </p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   if (!offers.length) return null;

//   return (
//     <section className="w-full bg-white py-12 sm:py-14 lg:py-16">
//       <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-4">
//         <div className="mb-8 text-center sm:mb-10">
//           <h2 className="text-3xl font-semibold text-[#151d3b] sm:text-4xl">
//             Special Offers
//           </h2>

//           <p className="mx-auto mt-3 max-w-[620px] text-sm text-slate-500">
//             Discover curated offers across categories with trusted services.
//           </p>
//         </div>

//         <div className="overflow-hidden">
//           <div
//             className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
//             style={{
//               transform: `translateX(-${startIndex * cardWidth}%)`,
//             }}
//           >
//             {offers.map((offer) => {
//               const added = isInCart(offer.slug);

//               return (
//                 <div
//                   key={`${offer.id}-${cartVersion}`}
//                   className="flex-shrink-0 px-2 sm:px-3 lg:px-4"
//                   style={{ width: `${cardWidth}%` }}
//                 >
//                   <div
//                     className={`flex h-full flex-col rounded-xl border bg-white transition hover:-translate-y-1 ${
//                       offer.highlighted
//                         ? "shadow-lg"
//                         : "shadow-sm hover:shadow-md"
//                     }`}
//                   >
//                     <div
//                       className="h-[220px] w-full cursor-pointer overflow-hidden rounded-t-xl sm:h-[240px] lg:h-[260px]"
//                       onClick={() => handleImageClick(offer)}
//                     >
//                       <img
//                         src={offer.image}
//                         alt={offer.title}
//                         className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
//                       />
//                     </div>

//                     <div className="flex min-h-[250px] flex-1 flex-col justify-between p-4 sm:min-h-[260px] sm:p-5">
//                       <div>
//                         <p className="text-[10px] font-semibold uppercase text-green-600">
//                           {offer.category}
//                         </p>

//                         <h3 className="mt-2 text-base font-semibold text-[#151d3b] sm:text-lg">
//                           {offer.title}
//                         </h3>

//                         <div className="mt-2 flex flex-wrap gap-1">
//                           {offer.tags.map((tag) => (
//                             <span
//                               key={tag}
//                               className="rounded-full bg-green-100 px-2 py-1 text-[9px] text-green-600"
//                             >
//                               {tag}
//                             </span>
//                           ))}
//                         </div>

//                         <p className="mt-3 text-xs leading-5 text-slate-500 sm:text-[13px]">
//                           {offer.description}
//                         </p>

//                         <p className="mt-3 text-xs font-semibold text-[#151d3b] sm:text-sm">
//                           {offer.provider}
//                         </p>
//                       </div>

//                       <div className="mt-4 flex items-center justify-between gap-3">
//                         <button
//                           type="button"
//                           onClick={(e) => handleCartToggle(e, offer)}
//                           className={`rounded px-4 py-2 text-xs text-white transition sm:text-sm ${
//                             added
//                               ? "bg-[#03a685] hover:bg-[#028e72]"
//                               : "bg-green-600 hover:bg-green-700"
//                           }`}
//                         >
//                           {added ? "Remove" : "Add to cart"}
//                         </button>

//                         <div className="text-right">
//                           <span className="text-sm font-semibold text-[#151d3b] sm:text-base">
//                             ₹{Number(offer.price).toLocaleString("en-IN")}
//                           </span>
//                           <span className="ml-2 text-xs text-gray-400 line-through sm:text-sm">
//                             ₹{Number(offer.oldPrice).toLocaleString("en-IN")}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         <div className="mt-8 flex justify-center gap-4">
//           <button
//             onClick={handlePrev}
//             disabled={startIndex === 0}
//             className={`flex h-9 w-9 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${
//               startIndex === 0
//                 ? "border-gray-200 text-gray-300"
//                 : "border-green-200 text-green-600 hover:bg-green-50"
//             }`}
//           >
//             ←
//           </button>

//           <button
//             onClick={handleNext}
//             disabled={startIndex === maxStartIndex}
//             className={`flex h-9 w-9 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${
//               startIndex === maxStartIndex
//                 ? "border-gray-200 text-gray-300"
//                 : "border-green-200 text-green-600 hover:bg-green-50"
//             }`}
//           >
//             →
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default SpecialOffersSection;