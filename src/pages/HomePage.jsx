// import { useEffect,useState } from "react";
// import { useLocation } from "react-router-dom";
// import CategoriesSection from "../components/CategoriesSection";
// import FeaturesStrip from "../components/FeaturesStrip";
// import ProductShowcase from "../components/ProductShowcase";
// import StatsSection from "../components/StatsSection";
// import Hero from "../components/Hero";
// import NewsletterBanner from "../components/NewsletterBanner";
// import BestSeller from "../components/BestSeller";
// import SpecialOffersSection from "../components/SpecialOffersSection";
// import DatabaseOnSaleSection from "../components/DatabaseOnSaleSection";
// import TestimonialsSection from "../components/TestimonialsSection";


// // export default function HomePage() {
// //   const [selectedCategory, setSelectedCategory] = useState("Real Estate");
// //   const navigate = useNavigate();


// export default function HomePage() {
// 	const [selectedCategory, setSelectedCategory] = useState("Real Estate");

// 	const location = useLocation();
  
// 	useEffect(() => {
// 	  if (location.state?.scrollToDatabaseOnSale) {
// 		setTimeout(() => {
// 		  const section = document.getElementById("database-on-sale-section");
// 		  if (section) {
// 			section.scrollIntoView({ behavior: "smooth", block: "start" });
// 		  }
// 		}, 100);
// 	  }
// 	}, [location]);

//   return (
//     <>
//       {/* Hero */}
//       <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
//         <Hero />
//         <BestSeller />
//       </section>

//       {/* Features */}
//       <section className="mb-8">
//         <FeaturesStrip />
//       </section>

//       {/* Showcase */}
//       <section className="mb-10">
//         <ProductShowcase
//           selectedCategory={selectedCategory}
//           setSelectedCategory={setSelectedCategory}
//         />
//       </section>

//       {/* Categories */}
//       <section id= "categories" className="scroll-mt-24 pt-6">
//         <CategoriesSection />
//       </section>

//       {/* Offers */}
//       <section className="mb-10">
//         <SpecialOffersSection />
//       </section>

//       {/* Data Base on Sale */}

//       <section className="mb-10">
//           <DatabaseOnSaleSection />      
//       </section>
//       <section className="mb-10">
// 	  	<TestimonialsSection />
// 	  </section>

//       {/* Stats */}
//       <section className="mb-10">
//         <StatsSection />
//       </section>

//       <section className="mb-10">
//         <NewsletterBanner />
//       </section>
//     </>
//   );
// }





// import { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import CategoriesSection from "../components/CategoriesSection";
// import FeaturesStrip from "../components/FeaturesStrip";
// import ProductShowcase from "../components/ProductShowcase";
// import StatsSection from "../components/StatsSection";
// import Hero from "../components/Hero";
// import NewsletterBanner from "../components/NewsletterBanner";
// import BestSeller from "../components/BestSeller";
// import SpecialOffersSection from "../components/SpecialOffersSection";
// import DatabaseOnSaleSection from "../components/DatabaseOnSaleSection";
// import TestimonialsSection from "../components/TestimonialsSection";

// export default function HomePage() {
//   const [selectedCategory, setSelectedCategory] = useState("Real Estate");
//   const location = useLocation();

//   useEffect(() => {
//     if (location.state?.scrollToDatabaseOnSale) {
//       setTimeout(() => {
//         const section = document.getElementById("database-on-sale-section");
//         if (section) {
//           section.scrollIntoView({ behavior: "smooth", block: "start" });
//         }
//       }, 100);
//     }
//   }, [location]);

//   return (
//     <>
//       <section className="mb-6 grid grid-cols-1 gap-5 lg:mb-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
//         <div className="min-w-0">
//           <Hero />
//         </div>

//         <div className="min-w-0">
//           <BestSeller />
//         </div>
//       </section>

//       <section className="mb-6 sm:mb-8">
//         <FeaturesStrip />
//       </section>

//       <section className="mb-8 sm:mb-10">
//         <ProductShowcase
//           selectedCategory={selectedCategory}
//           setSelectedCategory={setSelectedCategory}
//         />
//       </section>

//       <section id="categories" className="scroll-mt-24 pt-2 sm:pt-4 md:pt-6">
//         <CategoriesSection />
//       </section>

//       <section className="mb-8 sm:mb-10">
//         <SpecialOffersSection />
//       </section>

//       <section id="database-on-sale-section" className="mb-8 sm:mb-10">
//         <DatabaseOnSaleSection />
//       </section>

//       <section className="mb-8 sm:mb-10">
//         <TestimonialsSection />
//       </section>

//       <section className="mb-8 sm:mb-10">
//         <StatsSection />
//       </section>

//       <section className="mb-8 sm:mb-10">
//         <NewsletterBanner />
//       </section>
//     </>
//   );
// }


import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import CategoriesSection from "../components/CategoriesSection";
import FeaturesStrip from "../components/FeaturesStrip";
import ProductShowcase from "../components/ProductShowcase";
import StatsSection from "../components/StatsSection";
import Hero from "../components/Hero";
import NewsletterBanner from "../components/NewsletterBanner";
import BestSeller from "../components/BestSeller";
import SpecialOffersSection from "../components/SpecialOffersSection";
import DatabaseOnSaleSection from "../components/DatabaseOnSaleSection";
import TestimonialsSection from "../components/TestimonialsSection";
import FlashSaleSection from "../components/FlashSaleSection";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("Real Estate");
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToDatabaseOnSale) {
      setTimeout(() => {
        const section = document.getElementById("database-on-sale-section");
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, [location]);

  return (
    <div className="w-full">
      <section className="mb-6 grid grid-cols-1 gap-5 lg:mb-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <Hero />
        </div>

        <div className="hidden min-w-0 lg:block">
          <BestSeller />
        </div>
      </section>

      <section className="mb-6 sm:mb-8">
        <FeaturesStrip />
      </section>

      <section className="mb-8 sm:mb-10">
        <ProductShowcase
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </section>

      <section id="categories" className="scroll-mt-24 pt-2 sm:pt-4 md:pt-6">
        <CategoriesSection />
      </section>

      <section className="mb-8 sm:mb-10">
        <SpecialOffersSection />
      </section>

      <section className="mb-8 sm:mb-10">
        <FlashSaleSection />
      </section>

      <section id="database-on-sale-section" className="mb-8 sm:mb-10">
        <DatabaseOnSaleSection />
      </section>

      <section className="mb-8 sm:mb-10">
        <TestimonialsSection />
      </section>

      <section className="mb-8 sm:mb-10">
        <StatsSection />
      </section>

      <section className="mb-8 sm:mb-10">
        <NewsletterBanner />
      </section>
    </div>
  );
}