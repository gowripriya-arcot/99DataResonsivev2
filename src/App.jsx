import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import CartPage from "./pages/CartPage";
import PaymentPage from "./pages/PaymentPage";
import WishlistPage from "./pages/WishlistPage";
import CategoryPage from "./pages/CategoryPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import AboutData from "./pages/AboutData";
import LocationDataPage from "./pages/LocationDataPage";
import EnquiryPage from "./pages/EnquiryPage";
import BuyItemPage from "./pages/BuyItemPage";
import FreeSampleData from "./pages/FreeSampleData";
import ScrollToTop from "./components/ScrollToTop";

function CategoryPageWrapper() {
  const { slug } = useParams();
  return <CategoryPage key={slug} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:slug" element={<CategoryPageWrapper />} />
          <Route path="/dataset/:slug" element={<CategoryDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/buy-items" element={<BuyItemPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about-data" element={<AboutData />} />
          <Route path="/location-data" element={<LocationDataPage />} />
          <Route path="/get-sample-data" element={<FreeSampleData />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}


// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import MainLayout from "./layouts/MainLayout";
// import HomePage from "./pages/HomePage";
// import CategoryDetailPage from "./pages/CategoryDetailPage";
// import CartPage from "./pages/CartPage";
// import PaymentPage from "./pages/PaymentPage";
// import WishlistPage from "./pages/WishlistPage";
// import CategoryPage from "./pages/CategoryPage";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import Profile from "./pages/Profile";
// import EnquiryPage from "./pages/EnquiryPage";
// import BuyItemPage from "./pages/BuyItemPage";
// import ScrollToTop from "./components/ScrollToTop";


// function CategoryPageWrapper() {
//   const { slug } = useParams();
//   return <CategoryPage key={slug} />;
// }


// export default function App() {
//   return (
//     <BrowserRouter>
//      <ScrollToTop />
//       <Routes>
//         <Route element={<MainLayout />}>
//           {/* Navbar routes */}
//           <Route path="/" element={<HomePage />} />
//           <Route path="/category/:slug" element={<CategoryPage />} />
//           <Route path="/category/:slug" element={<CategoryPageWrapper />} />
//           <Route path="/dataset/:slug" element={<CategoryDetailPage />} />
//           <Route path="/cart" element={<CartPage />} />
//           <Route path="/wishlist" element={<WishlistPage />} />
//           <Route path="/payment" element={<PaymentPage />} />
//           <Route path="/buy-items" element={<BuyItemPage />} />          
//           <Route path="/enquiry" element={<EnquiryPage />} />
//           <Route path="/profile" element={<Profile />} />
//         </Route>

//         {/* Outside navbar layout */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

