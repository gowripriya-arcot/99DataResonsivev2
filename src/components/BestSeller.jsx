import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const featuredItems = [
  {
    title: "Luxury Homes",
    category: "REAL ESTATE",
    price: "45.25",
    old: "60.00",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
    slug: "luxury-homes",
  },
  {
    title: "Comfort Hostels",
    category: "HOSTELS",
    price: "32.50",
    old: "48.00",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    slug: "comfort-hostels",
  },
  {
    title: "Abroad Services",
    category: "OVERSEAS",
    price: "55.00",
    old: "74.00",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
    slug: "abroad-services",
  },
  {
    title: "Hospital Care",
    category: "HOSPITALS",
    price: "28.40",
    old: "41.00",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
    slug: "hospital-care",
  },
  {
    title: "Top Institutes",
    category: "EDUCATION INSTITUTES",
    price: "39.90",
    old: "59.00",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    slug: "top-institutes",
  },
];

export default function BestSeller() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const prev = () => {
    setCurrent(
      (prevIndex) => (prevIndex - 1 + featuredItems.length) % featuredItems.length
    );
  };

  const next = () => {
    setCurrent((prevIndex) => (prevIndex + 1) % featuredItems.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prevIndex) => (prevIndex + 1) % featuredItems.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const item = featuredItems[current];

  const handleNavigate = () => {
    navigate(`/dataset/${item.slug}`);
  };

  return (
    <div className="relative mx-auto flex w-full max-w-full flex-col items-center rounded-[22px] bg-[#8f8f8f] px-4 py-6 shadow-lg sm:max-w-[420px] sm:rounded-[24px] sm:px-5 sm:py-7 lg:max-w-[320px]">
      <div className="text-center">
        <h2 className="text-[22px] font-bold leading-none text-white sm:text-[26px] lg:text-[28px]">
          Best Seller
        </h2>
        <p className="mt-2 text-[11px] text-white/80 sm:text-[12px]">
          Based on sales this week
        </p>
      </div>

      <div className="relative mt-5 flex w-full items-center justify-center sm:mt-6">
        <button
          onClick={prev}
          className="absolute left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30 sm:h-9 sm:w-9"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          onClick={handleNavigate}
          className="h-[210px] w-[150px] cursor-pointer overflow-hidden rounded-[16px] border border-white/70 bg-white shadow-md sm:h-[240px] sm:w-[170px] sm:rounded-[18px] lg:h-[250px] lg:w-[180px]"
        >
          <img
            src={item.img}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        </div>

        <button
          onClick={next}
          className="absolute right-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30 sm:h-9 sm:w-9"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-4 text-center sm:mt-5">
        <p
          onClick={handleNavigate}
          className="cursor-pointer text-[16px] font-semibold text-white sm:text-[18px]"
        >
          {item.title}
        </p>
        <p className="mt-1 text-[10px] font-medium uppercase tracking-[1.2px] text-white/75 sm:text-[11px] sm:tracking-[1.5px]">
          {item.category}
        </p>
      </div>

      <div
        onClick={handleNavigate}
        className="mt-4 cursor-pointer rounded-[14px] bg-white px-5 py-3 shadow-sm sm:mt-5 sm:px-6"
      >
        <div className="flex items-center justify-center gap-3">
          <span className="text-[11px] text-gray-400 line-through sm:text-[12px]">
            Rs {item.old}
          </span>
          <span className="text-[13px] font-bold text-[#111827] sm:text-[14px]">
            Rs {item.price}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 sm:mt-5">
        {featuredItems.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2.5 w-2.5 rounded-full transition ${
              current === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// import { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { getBestSellerItems } from "../api/datasetsApi";

// export default function BestSeller() {
//   const [current, setCurrent] = useState(0);
//   const [featuredItems, setFeaturedItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     let mounted = true;

//     async function loadBestSellers() {
//       try {
//         setLoading(true);
//         const data = await getBestSellerItems();
//         if (mounted) {
//           setFeaturedItems(data);
//         }
//       } catch (error) {
//         console.error("Failed to load best seller items:", error);
//       } finally {
//         if (mounted) {
//           setLoading(false);
//         }
//       }
//     }

//     loadBestSellers();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   useEffect(() => {
//     if (featuredItems.length === 0) return;

//     const interval = setInterval(() => {
//       setCurrent((prevIndex) => (prevIndex + 1) % featuredItems.length);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [featuredItems]);

//   const prev = () => {
//     if (featuredItems.length === 0) return;
//     setCurrent(
//       (prevIndex) => (prevIndex - 1 + featuredItems.length) % featuredItems.length
//     );
//   };

//   const next = () => {
//     if (featuredItems.length === 0) return;
//     setCurrent((prevIndex) => (prevIndex + 1) % featuredItems.length);
//   };

//   if (loading) {
//     return (
//       <div className="relative mx-auto flex w-full max-w-full flex-col items-center rounded-[22px] bg-[#8f8f8f] px-4 py-6 shadow-lg sm:max-w-[420px] sm:rounded-[24px] sm:px-5 sm:py-7 lg:max-w-[320px]">
//         <div className="text-center">
//           <h2 className="text-[22px] font-bold leading-none text-white sm:text-[26px] lg:text-[28px]">
//             Best Seller
//           </h2>
//           <p className="mt-2 text-[11px] text-white/80 sm:text-[12px]">
//             Loading...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (featuredItems.length === 0) return null;

//   const item = featuredItems[current];

//   const handleNavigate = () => {
//     navigate(`/dataset/${item.slug}`);
//   };

//   return (
//     <div className="relative mx-auto flex w-full max-w-full flex-col items-center rounded-[22px] bg-[#8f8f8f] px-4 py-6 shadow-lg sm:max-w-[420px] sm:rounded-[24px] sm:px-5 sm:py-7 lg:max-w-[320px]">
//       <div className="text-center">
//         <h2 className="text-[22px] font-bold leading-none text-white sm:text-[26px] lg:text-[28px]">
//           Best Seller
//         </h2>
//         <p className="mt-2 text-[11px] text-white/80 sm:text-[12px]">
//           Based on sales this week
//         </p>
//       </div>

//       <div className="relative mt-5 flex w-full items-center justify-center sm:mt-6">
//         <button
//           onClick={prev}
//           className="absolute left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30 sm:h-9 sm:w-9"
//         >
//           <ChevronLeft size={18} />
//         </button>

//         <div
//           onClick={handleNavigate}
//           className="h-[210px] w-[150px] cursor-pointer overflow-hidden rounded-[16px] border border-white/70 bg-white shadow-md sm:h-[240px] sm:w-[170px] sm:rounded-[18px] lg:h-[250px] lg:w-[180px]"
//         >
//           <img
//             src={item.img}
//             alt={item.title}
//             className="h-full w-full object-cover"
//           />
//         </div>

//         <button
//           onClick={next}
//           className="absolute right-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30 sm:h-9 sm:w-9"
//         >
//           <ChevronRight size={18} />
//         </button>
//       </div>

//       <div className="mt-4 text-center sm:mt-5">
//         <p
//           onClick={handleNavigate}
//           className="cursor-pointer text-[16px] font-semibold text-white sm:text-[18px]"
//         >
//           {item.title}
//         </p>
//         <p className="mt-1 text-[10px] font-medium uppercase tracking-[1.2px] text-white/75 sm:text-[11px] sm:tracking-[1.5px]">
//           {item.category}
//         </p>
//       </div>

//       <div
//         onClick={handleNavigate}
//         className="mt-4 cursor-pointer rounded-[14px] bg-white px-5 py-3 shadow-sm sm:mt-5 sm:px-6"
//       >
//         <div className="flex items-center justify-center gap-3">
//           <span className="text-[11px] text-gray-400 line-through sm:text-[12px]">
//             Rs {item.old}
//           </span>
//           <span className="text-[13px] font-bold text-[#111827] sm:text-[14px]">
//             Rs {item.price}
//           </span>
//         </div>
//       </div>

//       <div className="mt-4 flex items-center gap-2 sm:mt-5">
//         {featuredItems.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`h-2.5 w-2.5 rounded-full transition ${
//               current === index ? "bg-white" : "bg-white/40"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }