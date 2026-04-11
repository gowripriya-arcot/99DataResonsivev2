// MainLayout Without Responsiveness


// import { Outlet, useLocation } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import DetailfeatureSection from "../components/DetailfeatureSection";

// export default function MainLayout() {
//   const location = useLocation();

//   // change this based on your actual detail page route
//   const showDetailFeature =
//     location.pathname.startsWith("/category/") ||
//     location.pathname.startsWith("/category-details/") ||
//     location.pathname.startsWith("/detailcategory/");

//   return (
//     <main className="min-h-screen bg-white text-slate-900 flex flex-col">
//       <Navbar />

//       <section className="mx-auto max-w-[1300px] px-4 pt-6 flex-1 w-full">
//         <Outlet />
//       </section>

//       {showDetailFeature && (
//         <section className="mx-auto max-w-[1300px] px-4 pt-6 w-full">
//           <DetailfeatureSection />
//         </section>
//       )}

//       <section className="w-full">
//         <Footer />
//       </section>
//     </main>
//   );
// }



import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DetailfeatureSection from "../components/DetailfeatureSection";

export default function MainLayout() {
  const location = useLocation();

  const showDetailFeature =
    location.pathname.startsWith("/category/") ||
    location.pathname.startsWith("/category-details/") ||
    location.pathname.startsWith("/detailcategory/");

  return (
    <main className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />

      <section className="mx-auto w-full max-w-[1300px] flex-1 px-4 pt-4 sm:px-5 sm:pt-5 md:px-6 md:pt-6 lg:px-8">
        <Outlet />
      </section>

      {showDetailFeature && (
        <section className="mx-auto w-full max-w-[1300px] px-4 pt-4 sm:px-5 sm:pt-5 md:px-6 md:pt-6 lg:px-8">
          <DetailfeatureSection />
        </section>
      )}

      <section className="w-full">
        <Footer />
      </section>
    </main>
  );
}