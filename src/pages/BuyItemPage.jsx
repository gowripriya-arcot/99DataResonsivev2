// import React, { useEffect, useMemo, useState } from "react";
// import { ArrowLeft, Eye, Download, PackageCheck } from "lucide-react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { getCurrentUser } from "../utils/storage";
// import { detailPageData, saleItems } from "../data/categoryDetails";

// function getUserBoughtKey(user) {
//   if (!user?.email) return "bought_guest";
//   return `bought_${user.email}`;
// }

// function getPurchasedIds(user) {
//   try {
//     const userItems = JSON.parse(
//       localStorage.getItem(getUserBoughtKey(user)) || "[]"
//     );

//     if (Array.isArray(userItems) && userItems.length > 0) {
//       return userItems;
//     }

//     const fallback = JSON.parse(localStorage.getItem("purchasedItems") || "[]");
//     return Array.isArray(fallback) ? fallback : [];
//   } catch {
//     return [];
//   }
// }

// function getNumericPrice(price) {
//   return Number(String(price || "0").replace(/[^\d.]/g, "")) || 0;
// }

// function getItemById(id) {
//   if (!id) return null;

//   const slug = String(id);

//   const detailItem = detailPageData?.[slug];
//   const saleItem = Array.isArray(saleItems)
//     ? saleItems.find((item) => item.slug === slug)
//     : null;

//   if (!detailItem && !saleItem) return null;

//   return {
//     id: saleItem?.id || slug,
//     slug,
//     category: detailItem?.category || saleItem?.category || "Business Data",
//     title: detailItem?.title || saleItem?.title || "Purchased Dataset",
//     image:
//       detailItem?.heroImage ||
//       saleItem?.image ||
//       "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
//     price: getNumericPrice(detailItem?.price || saleItem?.price),
//     oldPrice: getNumericPrice(
//       detailItem?.oldPrice ||
//         saleItem?.oldPrice ||
//         detailItem?.price ||
//         saleItem?.price
//     ),
//     discount: detailItem?.discount || saleItem?.discount || "",
//     description:
//       detailItem?.description ||
//       saleItem?.description ||
//       "Verified business dataset ready for access.",
//   };
// }

// export default function BuyItemPage() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [purchasedIds, setPurchasedIds] = useState([]);

//   useEffect(() => {
//     const loadPurchased = () => {
//       const user = getCurrentUser?.();

//       if (!user) {
//         setPurchasedIds([]);
//         return;
//       }

//       const ids = getPurchasedIds(user);
//       setPurchasedIds(ids);
//     };

//     loadPurchased();

//     window.addEventListener("storage", loadPurchased);
//     window.addEventListener("purchasedUpdated", loadPurchased);
//     window.addEventListener("authChanged", loadPurchased);

//     return () => {
//       window.removeEventListener("storage", loadPurchased);
//       window.removeEventListener("purchasedUpdated", loadPurchased);
//       window.removeEventListener("authChanged", loadPurchased);
//     };
//   }, []);

//   const purchasedItems = useMemo(() => {
//     return purchasedIds.map((id) => getItemById(id)).filter(Boolean);
//   }, [purchasedIds]);

//   const handleDownload = (item) => {
//     const csv = `Title,${item.title}\nCategory,${item.category}\nPrice,₹ ${item.price}`;
//     const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);

//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `${item.slug}.csv`;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   return (
//     <section className="min-h-screen bg-[#f8fafc] pb-12">
//       <div className="mx-auto max-w-[1280px] px-3 pt-4 sm:px-4 sm:pt-5 lg:px-4 lg:pt-6">
//         {location.state?.fromPayment && (
//           <div className="mb-4 rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700 sm:mb-6 sm:p-4">
//             Payment successful. Your data is available here.
//           </div>
//         )}

//         <div className="mb-4 rounded-xl bg-white p-4 shadow-sm sm:mb-5 sm:p-5">
//           <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <h1 className="text-xl font-bold text-[#0f172a] sm:text-2xl">
//                 My Purchased Data
//               </h1>
//               <p className="mt-1 text-sm text-gray-500">
//                 {purchasedItems.length} item{purchasedItems.length === 1 ? "" : "s"}
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={() => navigate(-1)}
//               className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
//             >
//               <ArrowLeft size={16} />
//               Back
//             </button>
//           </div>
//         </div>

//         {purchasedItems.length === 0 ? (
//           <div className="rounded-xl bg-white px-5 py-12 text-center shadow-sm sm:px-8">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600 sm:h-20 sm:w-20">
//               <PackageCheck size={28} className="sm:h-8 sm:w-8" />
//             </div>

//             <h2 className="mt-5 text-xl font-bold text-[#0f172a] sm:text-2xl">
//               No Purchased Data Yet
//             </h2>

//             <p className="mx-auto mt-3 max-w-[540px] text-sm leading-7 text-slate-500">
//               After successful payment, your purchased datasets will appear here
//               for quick viewing and download access.
//             </p>

//             <button
//               type="button"
//               onClick={() => navigate("/")}
//               className="mt-8 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 sm:px-6"
//             >
//               <ArrowLeft size={18} />
//               Continue Shopping
//             </button>
//           </div>
//         ) : (
//           <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
//             {purchasedItems.map((item) => (
//               <div
//                 key={item.slug}
//                 className="overflow-hidden rounded-xl bg-white shadow-sm"
//               >
//                 <div className="relative">
//                   <img
//                     src={item.image}
//                     alt={item.title}
//                     className="h-28 w-full object-cover sm:h-32 lg:h-36"
//                   />

//                   {item.discount ? (
//                     <span className="absolute left-0 top-3 rounded-r-lg bg-orange-500 px-2 py-1 text-[10px] font-semibold text-white sm:text-[11px]">
//                       {item.discount}
//                     </span>
//                   ) : null}
//                 </div>

//                 <div className="p-3 sm:p-4">
//                   <div className="mb-2 flex flex-wrap gap-1.5">
//                     <span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-600 sm:text-[11px]">
//                       {item.category}
//                     </span>
//                     <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700 sm:text-[11px]">
//                       Purchased
//                     </span>
//                   </div>

//                   <h2 className="line-clamp-2 text-[13px] font-bold leading-5 text-[#0f172a] sm:text-[14px]">
//                     {item.title}
//                   </h2>

//                   <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-gray-500 sm:text-[12px]">
//                     {item.description}
//                   </p>

//                   <div className="mt-3 flex flex-wrap items-center gap-2">
//                     <span className="text-[16px] font-bold text-[#0f172a] sm:text-[18px]">
//                       ₹ {item.price}
//                     </span>

//                     {item.oldPrice > item.price ? (
//                       <span className="text-[11px] font-medium text-slate-400 line-through sm:text-[12px]">
//                         ₹ {item.oldPrice}
//                       </span>
//                     ) : null}
//                   </div>

//                   <div className="mt-3 flex flex-col gap-2">
//                     <button
//                       type="button"
//                       onClick={() => navigate(`/dataset/${item.slug}`)}
//                       className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-3 py-2 text-[12px] font-semibold text-white"
//                     >
//                       <Eye size={14} />
//                       View
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => handleDownload(item)}
//                       className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-[12px] font-semibold text-slate-700"
//                     >
//                       <Download size={14} />
//                       Download
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

















import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Database, Download, ArrowLeft, Eye } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { showcaseGroups } from "../data/categoryDetails";

function getPurchasedItems() {
  try {
    return JSON.parse(localStorage.getItem("purchasedItems") || "[]");
  } catch {
    return [];
  }
}

function getNumericPrice(price) {
  return Number(String(price || "0").replace(/[^\d.]/g, "")) || 0;
}

function buildPurchasedData() {
  const purchasedKeys = getPurchasedItems();

  const allItems = showcaseGroups.flatMap((group) => {
    const recommended = (group.recommendedItems || []).map((item) => ({
      ...item,
      category: group.category,
    }));

    const trending = (group.trendingItems || []).map((item) => ({
      ...item,
      category: group.category,
    }));

    return [...recommended, ...trending];
  });

  return purchasedKeys
    .map((key) => {
      const found = allItems.find(
        (item) =>
          String(item.slug) === String(key) ||
          String(item.id) === String(key)
      );

      if (found) {
        return {
          slug: found.slug || key,
          title: found.title || "Purchased Dataset",
          heroImage:
            found.heroImage ||
            found.image ||
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
          price: getNumericPrice(found.price),
          oldPrice: getNumericPrice(found.oldPrice || found.price),
          category: found.category || "Business Data",
          location: found.location || "Telangana & Andhra Pradesh",
          discount: found.discount || "",
          description:
            found.description || "Verified business dataset ready for access.",
        };
      }

      return {
        slug: key,
        title: String(key).replace(/-/g, " "),
        heroImage:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
        price: 0,
        oldPrice: 0,
        category: "Purchased Data",
        location: "India",
        discount: "",
        description: "Purchased dataset available.",
      };
    })
    .reverse();
}

export default function BuyerPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [buyerItems, setBuyerItems] = useState(buildPurchasedData());

  useEffect(() => {
    const updatePurchased = () => setBuyerItems(buildPurchasedData());

    updatePurchased();
    window.addEventListener("purchasedUpdated", updatePurchased);

    return () =>
      window.removeEventListener("purchasedUpdated", updatePurchased);
  }, []);

  const handleDownload = (item) => {
    const csv = `Title,${item.title}\nCategory,${item.category}\nPrice,₹ ${item.price}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.slug}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>

      <section className="min-h-screen bg-[#f8fafc] pb-12">
        <div className="mx-auto max-w-[1280px] px-3 pt-4 sm:px-4 sm:pt-5 lg:px-4 lg:pt-6">
          {location.state?.fromPayment && (
            <div className="mb-4 rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700 sm:mb-6 sm:p-4">
              Payment successful. Your data is available here.
            </div>
          )}

          <div className="mb-5 rounded-2xl bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  My Purchased Data
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  {buyerItems.length} items
                </p>
              </div>

              <button
                onClick={() => navigate("/")}
                className="w-full rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white sm:w-auto"
              >
                Continue Shopping
              </button>
            </div>
          </div>

          {buyerItems.length === 0 ? (
            <div className="rounded-2xl bg-white px-5 py-12 text-center shadow-sm sm:px-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600 sm:h-20 sm:w-20">
                <Database size={28} className="sm:h-8 sm:w-8" />
              </div>

              <h2 className="mt-5 text-xl font-bold text-[#0f172a] sm:text-2xl">
                No Purchased Data Yet
              </h2>

              <p className="mx-auto mt-3 max-w-[540px] text-sm leading-7 text-slate-500">
                Once you purchase business data from your platform, it will appear
                here for quick viewing and download access.
              </p>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white"
              >
                <ArrowLeft size={18} />
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
              {buyerItems.map((item) => (
                <div
                  key={item.slug}
                  className="overflow-hidden rounded-xl bg-white shadow-sm"
                >
                  <div className="relative">
                    <img
                      src={item.heroImage}
                      alt={item.title}
                      className="h-32 w-full object-cover sm:h-36 md:h-40 lg:h-36 xl:h-40"
                    />

                    {item.discount && (
                      <span className="absolute left-0 top-2 rounded-r-lg bg-orange-500 px-2 py-1 text-[9px] font-semibold text-white sm:text-[10px]">
                        {item.discount}
                      </span>
                    )}
                  </div>

                  <div className="p-2.5 sm:p-3">
                    <div className="mb-2 flex flex-wrap gap-1">
                      <span className="rounded-full bg-blue-50 px-2 py-1 text-[9px] font-semibold text-blue-600 sm:text-[10px]">
                        {item.category}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700 sm:text-[10px]">
                        Purchased
                      </span>
                    </div>

                    <h2 className="line-clamp-2 min-h-[36px] text-[12px] font-bold leading-4 text-[#0f172a] sm:text-[13px]">
                      {item.title}
                    </h2>

                    <p className="mt-1.5 line-clamp-2 min-h-[34px] text-[10px] leading-4 text-gray-500 sm:text-[11px]">
                      {item.description}
                    </p>

                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="text-[14px] font-bold text-[#0f172a] sm:text-[15px]">
                        ₹ {item.price}
                      </span>

                      {item.oldPrice > item.price && (
                        <span className="text-[10px] text-slate-400 line-through">
                          ₹ {item.oldPrice}
                        </span>
                      )}
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        onClick={() => navigate(`/dataset/${item.slug}`)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-black px-2 py-2 text-[11px] font-semibold text-white"
                      >
                        <Eye size={12} />
                        View
                      </button>

                      <button
                        onClick={() => handleDownload(item)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 px-2 py-2 text-[11px] font-semibold text-slate-700"
                      >
                        <Download size={12} />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}