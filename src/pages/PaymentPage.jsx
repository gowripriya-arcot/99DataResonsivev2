

// import React, { useMemo, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   CreditCard,
//   Smartphone,
//   Landmark,
//   ShieldCheck,
//   Zap,
//   BadgeCheck,
//   RotateCcw,
//   CheckCircle2,
// } from "lucide-react";

// function getCartItems() {
//   try {
//     return JSON.parse(localStorage.getItem("cartItems") || "[]");
//   } catch {
//     return [];
//   }
// }

// function setCartItems(items) {
//   localStorage.setItem("cartItems", JSON.stringify(items));
// }

// function getPurchasedItems() {
//   try {
//     return JSON.parse(localStorage.getItem("purchasedItems") || "[]");
//   } catch {
//     return [];
//   }
// }

// function setPurchasedItems(items) {
//   localStorage.setItem("purchasedItems", JSON.stringify(items));
// }

// function getNumericPrice(price) {
//   return Number(String(price || "0").replace(/[^\d.]/g, "")) || 0;
// }

// function BenefitCard({ icon, title, text }) {
//   return (
//     <div className="border border-[#dbe7ff] bg-[#f8fbff] p-4">
//       <div className="flex items-start gap-3">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1d4ed8] text-white">
//           {icon}
//         </div>
//         <div>
//           <h3 className="text-sm font-bold text-slate-900">{title}</h3>
//           <p className="mt-1 text-xs leading-5 text-slate-600">{text}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StepCircle({ active, completed, label, onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="flex flex-col items-center"
//     >
//       <div
//         className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
//           completed || active
//             ? "border-[#e11d48] bg-[#e11d48] text-white"
//             : "border-slate-300 bg-white text-slate-400"
//         }`}
//       >
//         {completed ? <CheckCircle2 className="h-5 w-5" /> : null}
//       </div>

//       <span
//         className={`mt-2 text-xs font-semibold ${
//           completed || active ? "text-slate-900" : "text-slate-400"
//         }`}
//       >
//         {label}
//       </span>
//     </button>
//   );
// }

// export default function PaymentPage() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const paymentData = location.state || {};

//   const fromCart =
//     Boolean(paymentData.fromCart) ||
//     (Array.isArray(paymentData.cartItems) && paymentData.cartItems.length > 0);

//   const [paymentMethod, setPaymentMethod] = useState("card");

//   const cartItems = useMemo(() => {
//     if (Array.isArray(paymentData.cartItems) && paymentData.cartItems.length > 0) {
//       return paymentData.cartItems;
//     }
//     return getCartItems();
//   }, [paymentData.cartItems]);

//   const loggedInUser = useMemo(() => {
//     try {
//       return JSON.parse(localStorage.getItem("user") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);

//   const [buyerInfo, setBuyerInfo] = useState({
//     firstName: loggedInUser.name ? loggedInUser.name.split(" ")[0] : "",
//     lastName: loggedInUser.name
//       ? loggedInUser.name.split(" ").slice(1).join(" ")
//       : "",
//     email: loggedInUser.email || "",
//     phone: loggedInUser.mobile || "",
//     address: "",
//     state: "",
//     zip: "",
//     city: "",
//     note: "",
//   });

//   const [formData, setFormData] = useState({
//     cardName: loggedInUser.name || "",
//     cardNumber: "",
//     cvv: "",
//     month: "",
//     year: "",
//     upiId: "",
//   });

//   const orderTitle = fromCart
//     ? `${cartItems.length} item${cartItems.length === 1 ? "" : "s"} from cart`
//     : paymentData.title || "Selected Product";

//   const subtotal = useMemo(() => {
//     if (typeof paymentData.subtotal === "number") {
//       return paymentData.subtotal;
//     }

//     if (fromCart) {
//       return cartItems.reduce(
//         (sum, item) => sum + getNumericPrice(item.price) * (item.quantity || 1),
//         0
//       );
//     }

//     return getNumericPrice(paymentData.price);
//   }, [paymentData.subtotal, fromCart, cartItems, paymentData.price]);

//   const platformFee =
//     typeof paymentData.platformFee === "number"
//       ? paymentData.platformFee
//       : subtotal > 0
//       ? 29
//       : 0;

//   const totalAmount =
//     typeof paymentData.total === "number"
//       ? paymentData.total
//       : subtotal + platformFee;

//   const finalPrice = `₹ ${totalAmount.toFixed(2)}`;

//   const handleBuyerChange = (e) => {
//     const { name, value } = e.target;
//     setBuyerInfo((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handlePaymentFieldChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const validateBuyerInfo = () => {
//     if (
//       !buyerInfo.firstName.trim() ||
//       !buyerInfo.lastName.trim() ||
//       !buyerInfo.email.trim() ||
//       !buyerInfo.phone.trim() ||
//       !buyerInfo.address.trim() ||
//       !buyerInfo.state.trim() ||
//       !buyerInfo.zip.trim() ||
//       !buyerInfo.city.trim()
//     ) {
//       alert("Please fill all buyer information fields");
//       return false;
//     }
//     return true;
//   };

//   const validatePaymentInfo = () => {
//     if (paymentMethod === "card") {
//       if (
//         !formData.cardName.trim() ||
//         !formData.cardNumber.trim() ||
//         !formData.cvv.trim() ||
//         !formData.month.trim() ||
//         !formData.year.trim()
//       ) {
//         alert("Please fill all card details");
//         return false;
//       }
//     }

//     if (paymentMethod === "upi" && !formData.upiId.trim()) {
//       alert("Please enter UPI ID");
//       return false;
//     }

//     if (paymentMethod === "bank" && !buyerInfo.note.trim()) {
//       alert("Please enter payment reference in note field");
//       return false;
//     }

//     return true;
//   };

//   const handlePayment = (e) => {
//     e.preventDefault();

//     if (!validateBuyerInfo()) return;
//     if (!validatePaymentInfo()) return;

//     const purchased = getPurchasedItems();

//     if (
//       !fromCart &&
//       paymentData.itemKey &&
//       purchased.includes(paymentData.itemKey)
//     ) {
//       alert("You already purchased this product");
//       navigate("/profile", {
//         state: {
//           success: true,
//           fromPayment: true,
//         },
//       });
//       return;
//     }

//     if (fromCart) {
//       const idsToAdd = cartItems.map((item) => item.id || item.slug);
//       const updatedPurchased = [...new Set([...purchased, ...idsToAdd])];

//       setPurchasedItems(updatedPurchased);
//       setCartItems([]);

//       window.dispatchEvent(new Event("purchasedUpdated"));
//       window.dispatchEvent(new Event("cartUpdated"));

//       alert("Payment successful");
//       navigate("/profile", {
//         state: {
//           success: true,
//           fromPayment: true,
//         },
//       });
//       return;
//     }

//     if (paymentData.itemKey) {
//       const updatedPurchased = [...new Set([...purchased, paymentData.itemKey])];
//       setPurchasedItems(updatedPurchased);

//       window.dispatchEvent(new Event("purchasedUpdated"));

//       alert("Payment successful");
//       navigate("/profile", {
//         state: {
//           success: true,
//           fromPayment: true,
//         },
//       });
//       return;
//     }

//     navigate("/profile");
//   };

//   return (
//     <section className="min-h-screen bg-[#f4f7fb] py-8">
//       <div className="mx-auto max-w-[1300px] px-4 sm:px-6">
//         <div className="mb-6 flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
//           <span
//             onClick={() => navigate("/")}
//             className="cursor-pointer hover:text-[#e11d48]"
//           >
//             Home
//           </span>

//           <span>/</span>

//           {fromCart ? (
//             <>
//               <span
//                 onClick={() => navigate("/cart")}
//                 className="cursor-pointer hover:text-[#e11d48]"
//               >
//                 Cart
//               </span>

//               <span>/</span>

//               <span className="font-semibold text-[#1d4ed8]">Payment</span>
//             </>
//           ) : (
//             <>
//               <span
//                 onClick={() =>
//                   paymentData.itemKey
//                     ? navigate(`/dataset/${paymentData.itemKey}`)
//                     : navigate("/")
//                 }
//                 className="cursor-pointer hover:text-[#e11d48]"
//               >
//                 {paymentData.title || "Product"}
//               </span>

//               <span>/</span>

//               <span className="font-semibold text-[#1d4ed8]">Payment</span>
//             </>
//           )}
//         </div>

//         <div className="rounded-2xl bg-white shadow-sm">
//           <div className="border-b border-slate-200 px-4 py-6 sm:px-8">
//             <div className="mx-auto flex max-w-[760px] items-center justify-between">
//               <StepCircle
//                 completed={true}
//                 active={false}
//                 label="Summary"
//                 onClick={() =>
//                   fromCart
//                     ? navigate("/cart")
//                     : paymentData.itemKey
//                     ? navigate(`/dataset/${paymentData.itemKey}`)
//                     : navigate("/")
//                 }
//               />

//               <StepCircle
//                 completed={true}
//                 active={false}
//                 label="Checkout"
//                 onClick={() => navigate("/cart")}
//               />

//               <StepCircle
//                 completed={false}
//                 active={true}
//                 label="Payment"
//                 onClick={() => navigate("/payment", { state: paymentData })}
//               />

//               <StepCircle
//                 completed={false}
//                 active={false}
//                 label="Done"
//                 onClick={() => navigate("/profile")}
//               />
//             </div>
//           </div>

//           <form onSubmit={handlePayment} className="px-4 py-8 sm:px-8">
//             <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
//               <div>
//                 <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
//                   <h2 className="text-2xl font-bold text-[#1d4ed8]">
//                     Buyer Information
//                   </h2>
//                   <p className="mt-1 text-sm text-slate-500">
//                     Enter customer details for order confirmation
//                   </p>

//                   <div className="mt-6 grid gap-4 sm:grid-cols-2">
//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         First Name
//                       </label>
//                       <input
//                         type="text"
//                         name="firstName"
//                         value={buyerInfo.firstName}
//                         onChange={handleBuyerChange}
//                         className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         Last Name
//                       </label>
//                       <input
//                         type="text"
//                         name="lastName"
//                         value={buyerInfo.lastName}
//                         onChange={handleBuyerChange}
//                         className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         Email
//                       </label>
//                       <input
//                         type="email"
//                         name="email"
//                         value={buyerInfo.email}
//                         onChange={handleBuyerChange}
//                         className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         Phone Number
//                       </label>
//                       <input
//                         type="text"
//                         name="phone"
//                         value={buyerInfo.phone}
//                         onChange={handleBuyerChange}
//                         className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         Address
//                       </label>
//                       <input
//                         type="text"
//                         name="address"
//                         value={buyerInfo.address}
//                         onChange={handleBuyerChange}
//                         className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         State
//                       </label>
//                       <input
//                         type="text"
//                         name="state"
//                         value={buyerInfo.state}
//                         onChange={handleBuyerChange}
//                         className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         ZIP Code
//                       </label>
//                       <input
//                         type="text"
//                         name="zip"
//                         value={buyerInfo.zip}
//                         onChange={handleBuyerChange}
//                         className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         City
//                       </label>
//                       <input
//                         type="text"
//                         name="city"
//                         value={buyerInfo.city}
//                         onChange={handleBuyerChange}
//                         className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className="mb-2 block text-sm font-semibold text-slate-700">
//                         Note
//                       </label>
//                       <textarea
//                         name="note"
//                         rows="4"
//                         value={buyerInfo.note}
//                         onChange={handleBuyerChange}
//                         className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#1d4ed8]"
//                         placeholder="Any special note or payment reference..."
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-6">
//                 <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
//                   <div className="flex items-start justify-between gap-4">
//                     <div>
//                       <h2 className="text-2xl font-bold text-[#1d4ed8]">
//                         Payment Method
//                       </h2>
//                       <p className="mt-1 text-sm text-slate-500">{orderTitle}</p>
//                     </div>
//                     <div className="rounded-xl bg-[#f1f5f9] px-4 py-3 text-right">
//                       <p className="text-xs font-semibold uppercase text-slate-500">
//                         Total
//                       </p>
//                       <p className="mt-1 text-xl font-bold text-[#e11d48]">
//                         {finalPrice}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-6 grid gap-3 sm:grid-cols-3">
//                     <button
//                       type="button"
//                       onClick={() => setPaymentMethod("card")}
//                       className={`rounded-xl border p-4 text-center ${
//                         paymentMethod === "card"
//                           ? "border-[#e11d48] bg-rose-50"
//                           : "border-slate-200 bg-white"
//                       }`}
//                     >
//                       <CreditCard className="mx-auto h-7 w-7 text-[#1d4ed8]" />
//                       <p className="mt-2 text-sm font-semibold">Card</p>
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => setPaymentMethod("upi")}
//                       className={`rounded-xl border p-4 text-center ${
//                         paymentMethod === "upi"
//                           ? "border-[#e11d48] bg-rose-50"
//                           : "border-slate-200 bg-white"
//                       }`}
//                     >
//                       <Smartphone className="mx-auto h-7 w-7 text-[#1d4ed8]" />
//                       <p className="mt-2 text-sm font-semibold">UPI</p>
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => setPaymentMethod("bank")}
//                       className={`rounded-xl border p-4 text-center ${
//                         paymentMethod === "bank"
//                           ? "border-[#e11d48] bg-rose-50"
//                           : "border-slate-200 bg-white"
//                       }`}
//                     >
//                       <Landmark className="mx-auto h-7 w-7 text-[#1d4ed8]" />
//                       <p className="mt-2 text-sm font-semibold">Bank</p>
//                     </button>
//                   </div>

//                   <div className="mt-6">
//                     {paymentMethod === "card" && (
//                       <div className="grid gap-4 sm:grid-cols-2">
//                         <div className="sm:col-span-2">
//                           <label className="mb-2 block text-sm font-semibold text-slate-700">
//                             Name on Card
//                           </label>
//                           <input
//                             type="text"
//                             name="cardName"
//                             value={formData.cardName}
//                             onChange={handlePaymentFieldChange}
//                             className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                           />
//                         </div>

//                         <div className="sm:col-span-2">
//                           <label className="mb-2 block text-sm font-semibold text-slate-700">
//                             Card Number
//                           </label>
//                           <input
//                             type="text"
//                             name="cardNumber"
//                             value={formData.cardNumber}
//                             onChange={handlePaymentFieldChange}
//                             placeholder="0000 0000 0000 0000"
//                             className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                           />
//                         </div>

//                         <div>
//                           <label className="mb-2 block text-sm font-semibold text-slate-700">
//                             CVV
//                           </label>
//                           <input
//                             type="password"
//                             name="cvv"
//                             value={formData.cvv}
//                             onChange={handlePaymentFieldChange}
//                             className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                           />
//                         </div>

//                         <div className="grid grid-cols-2 gap-3">
//                           <div>
//                             <label className="mb-2 block text-sm font-semibold text-slate-700">
//                               Month
//                             </label>
//                             <input
//                               type="text"
//                               name="month"
//                               value={formData.month}
//                               onChange={handlePaymentFieldChange}
//                               placeholder="08"
//                               className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                             />
//                           </div>

//                           <div>
//                             <label className="mb-2 block text-sm font-semibold text-slate-700">
//                               Year
//                             </label>
//                             <input
//                               type="text"
//                               name="year"
//                               value={formData.year}
//                               onChange={handlePaymentFieldChange}
//                               placeholder="2026"
//                               className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                             />
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     {paymentMethod === "upi" && (
//                       <div>
//                         <label className="mb-2 block text-sm font-semibold text-slate-700">
//                           UPI ID
//                         </label>
//                         <input
//                           type="text"
//                           name="upiId"
//                           value={formData.upiId}
//                           onChange={handlePaymentFieldChange}
//                           placeholder="example@upi"
//                           className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-[#1d4ed8]"
//                         />
//                       </div>
//                     )}

//                     {paymentMethod === "bank" && (
//                       <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
//                         <p className="text-sm font-semibold text-slate-900">
//                           Bank Transfer Details
//                         </p>
//                         <p className="mt-2 text-sm leading-6 text-slate-600">
//                           Transfer the amount and add the transaction reference
//                           in the note field. After confirmation, product access
//                           will be available in your profile or bought items section.
//                         </p>
//                       </div>
//                     )}
//                   </div>

//                   <button
//                     type="submit"
//                     className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-[#e11d48] px-6 text-sm font-bold text-white transition hover:bg-[#be123c]"
//                   >
//                     Place Order
//                   </button>
//                 </div>

//                 <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
//                   <h3 className="text-lg font-bold text-[#1d4ed8]">
//                     Order Summary
//                   </h3>

//                   <div className="mt-4 space-y-3">
//                     {fromCart ? (
//                       cartItems.length > 0 ? (
//                         cartItems.map((item, index) => (
//                           <div
//                             key={item.id || item.slug || index}
//                             className="flex items-center justify-between gap-3 rounded-xl bg-[#f8fafc] p-3"
//                           >
//                             <div className="min-w-0">
//                               <p className="truncate text-sm font-semibold text-slate-900">
//                                 {item.title}
//                               </p>
//                               <p className="mt-1 text-xs text-slate-500">
//                                 Qty: {item.quantity || 1}
//                               </p>
//                             </div>
//                             <p className="text-sm font-bold text-[#1d4ed8]">
//                               ₹ {(getNumericPrice(item.price) * (item.quantity || 1)).toFixed(2)}
//                             </p>
//                           </div>
//                         ))
//                       ) : (
//                         <p className="text-sm text-slate-500">No cart items found.</p>
//                       )
//                     ) : (
//                       <div className="flex items-center gap-4 rounded-xl bg-[#f8fafc] p-4">
//                         <div className="h-20 w-20 overflow-hidden rounded-xl bg-slate-100">
//                           {paymentData.image ? (
//                             <img
//                               src={paymentData.image}
//                               alt={paymentData.title || "Product"}
//                               className="h-full w-full object-cover"
//                             />
//                           ) : null}
//                         </div>
//                         <div className="min-w-0">
//                           <p className="text-sm font-semibold text-slate-900">
//                             {paymentData.title || "Selected Product"}
//                           </p>
//                           <p className="mt-1 text-xs text-slate-500">
//                             {paymentData.mode === "preview-unlock"
//                               ? "Unlock full dataset"
//                               : "Direct product purchase"}
//                           </p>
//                           <p className="mt-2 text-sm font-bold text-[#1d4ed8]">
//                             ₹ {getNumericPrice(paymentData.price).toFixed(2)}
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   <div className="mt-5 border-t border-dashed border-slate-300 pt-4">
//                     <div className="flex items-center justify-between text-sm">
//                       <span className="text-slate-600">Subtotal</span>
//                       <span className="font-medium text-slate-900">
//                         ₹ {subtotal.toFixed(2)}
//                       </span>
//                     </div>
//                     <div className="mt-2 flex items-center justify-between text-sm">
//                       <span className="text-slate-600">Platform Fee</span>
//                       <span className="font-medium text-slate-900">
//                         ₹ {platformFee.toFixed(2)}
//                       </span>
//                     </div>
//                     <div className="mt-3 flex items-center justify-between">
//                       <span className="text-base font-bold text-slate-900">
//                         Total
//                       </span>
//                       <span className="text-lg font-bold text-[#e11d48]">
//                         {finalPrice}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </form>
//         </div>

//         {/* <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
//           <BenefitCard
//             icon={<Zap className="h-5 w-5" />}
//             title="Fast Delivery"
//             text="Purchased data access is handled quickly and smoothly for your users."
//           />
//           <BenefitCard
//             icon={<ShieldCheck className="h-5 w-5" />}
//             title="Secure Checkout"
//             text="Your customers can use card, UPI, and bank transfer payment methods."
//           />
//           <BenefitCard
//             icon={<BadgeCheck className="h-5 w-5" />}
//             title="Verified Data"
//             text="Showcase trusted category-wise business data in a professional way."
//           />
//           <BenefitCard
//             icon={<RotateCcw className="h-5 w-5" />}
//             title="Support Ready"
//             text="User-friendly purchase flow with clear order and payment support."
//           />
//         </div> */}
//       </div>
//     </section>
//   );
// }




// import React, { useMemo, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   CreditCard,
//   Smartphone,
//   Landmark,
//   CheckCircle2,
// } from "lucide-react";
// import { getCurrentUser } from "../utils/storage";

// function getCartItems() {
//   try {
//     return JSON.parse(localStorage.getItem("cartItems") || "[]");
//   } catch {
//     return [];
//   }
// }

// function setCartItems(items) {
//   localStorage.setItem("cartItems", JSON.stringify(items));
// }

// function getUserBoughtKey(user) {
//   if (!user?.email) return "bought_guest";
//   return `bought_${user.email}`;
// }

// function getBoughtItemsByUser(user) {
//   try {
//     return JSON.parse(localStorage.getItem(getUserBoughtKey(user)) || "[]");
//   } catch {
//     return [];
//   }
// }

// function setBoughtItemsByUser(user, items) {
//   localStorage.setItem(getUserBoughtKey(user), JSON.stringify(items));
//   localStorage.setItem("purchasedItems", JSON.stringify(items));
// }

// function getNumericPrice(price) {
//   return Number(String(price || "0").replace(/[^\d.]/g, "")) || 0;
// }

// function StepCircle({ active, completed, label, onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="flex flex-col items-center"
//     >
//       <div
//         className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
//           completed || active
//             ? "border-[#e11d48] bg-[#e11d48] text-white"
//             : "border-slate-300 bg-white text-slate-400"
//         }`}
//       >
//         {completed ? <CheckCircle2 className="h-5 w-5" /> : null}
//       </div>

//       <span
//         className={`mt-2 text-xs font-semibold ${
//           completed || active ? "text-slate-900" : "text-slate-400"
//         }`}
//       >
//         {label}
//       </span>
//     </button>
//   );
// }







// import React, { useMemo, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   CreditCard,
//   Smartphone,
//   Landmark,
//   CheckCircle2,
// } from "lucide-react";
// import { getCurrentUser } from "../utils/storage";

// function getCartItems() {
//   try {
//     return JSON.parse(localStorage.getItem("cartItems") || "[]");
//   } catch {
//     return [];
//   }
// }

// function setCartItems(items) {
//   localStorage.setItem("cartItems", JSON.stringify(items));
// }

// function getUserBoughtKey(user) {
//   if (!user?.email) return "bought_guest";
//   return `bought_${user.email}`;
// }

// function getBoughtItemsByUser(user) {
//   try {
//     return JSON.parse(localStorage.getItem(getUserBoughtKey(user)) || "[]");
//   } catch {
//     return [];
//   }
// }

// function setBoughtItemsByUser(user, items) {
//   localStorage.setItem(getUserBoughtKey(user), JSON.stringify(items));
//   localStorage.setItem("purchasedItems", JSON.stringify(items));
// }

// function getNumericPrice(price) {
//   return Number(String(price || "0").replace(/[^\d.]/g, "")) || 0;
// }

// function StepCircle({ active, completed, label, onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="flex min-w-[58px] shrink-0 flex-col items-center text-center"
//     >
//       <div
//         className={`flex h-8 w-8 items-center justify-center rounded-full border-2 sm:h-10 sm:w-10 ${
//           completed || active
//             ? "border-[#e11d48] bg-[#e11d48] text-white"
//             : "border-slate-300 bg-white text-slate-400"
//         }`}
//       >
//         {completed ? <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" /> : null}
//       </div>

//       <span
//         className={`mt-1 text-[10px] font-semibold leading-4 sm:mt-2 sm:text-xs ${
//           completed || active ? "text-slate-900" : "text-slate-400"
//         }`}
//       >
//         {label}
//       </span>
//     </button>
//   );
// }

// export default function PaymentPage() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const paymentData = location.state || {};

//   const fromCart =
//     Boolean(paymentData.fromCart) ||
//     (Array.isArray(paymentData.cartItems) && paymentData.cartItems.length > 0);

//   const [paymentMethod, setPaymentMethod] = useState("card");

//   const cartItems = useMemo(() => {
//     if (Array.isArray(paymentData.cartItems) && paymentData.cartItems.length > 0) {
//       return paymentData.cartItems;
//     }
//     return getCartItems();
//   }, [paymentData.cartItems]);

//   const loggedInUser = useMemo(() => {
//     const userFromStorage = getCurrentUser?.();
//     if (userFromStorage) return userFromStorage;

//     try {
//       return JSON.parse(localStorage.getItem("user") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);

//   const [buyerInfo, setBuyerInfo] = useState({
//     firstName: loggedInUser.name ? loggedInUser.name.split(" ")[0] : "",
//     lastName: loggedInUser.name
//       ? loggedInUser.name.split(" ").slice(1).join(" ")
//       : "",
//     email: loggedInUser.email || "",
//     phone: loggedInUser.mobile || "",
//     address: "",
//     state: "",
//     zip: "",
//     city: "",
//     note: "",
//   });

//   const [formData, setFormData] = useState({
//     cardName: loggedInUser.name || "",
//     cardNumber: "",
//     cvv: "",
//     month: "",
//     year: "",
//     upiId: "",
//   });

//   const orderTitle = fromCart
//     ? `${cartItems.length} item${cartItems.length === 1 ? "" : "s"} from cart`
//     : paymentData.title || "Selected Product";

//   const subtotal = useMemo(() => {
//     if (typeof paymentData.subtotal === "number") {
//       return paymentData.subtotal;
//     }

//     if (fromCart) {
//       return cartItems.reduce(
//         (sum, item) => sum + getNumericPrice(item.price) * (item.quantity || 1),
//         0
//       );
//     }

//     return getNumericPrice(paymentData.price);
//   }, [paymentData.subtotal, fromCart, cartItems, paymentData.price]);

//   const platformFee =
//     typeof paymentData.platformFee === "number"
//       ? paymentData.platformFee
//       : subtotal > 0
//       ? 29
//       : 0;

//   const totalAmount =
//     typeof paymentData.total === "number"
//       ? paymentData.total
//       : subtotal + platformFee;

//   const finalPrice = `₹ ${totalAmount.toFixed(2)}`;

//   const handleBuyerChange = (e) => {
//     const { name, value } = e.target;
//     setBuyerInfo((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handlePaymentFieldChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const validateBuyerInfo = () => {
//     if (
//       !buyerInfo.firstName.trim() ||
//       !buyerInfo.lastName.trim() ||
//       !buyerInfo.email.trim() ||
//       !buyerInfo.phone.trim() ||
//       !buyerInfo.address.trim() ||
//       !buyerInfo.state.trim() ||
//       !buyerInfo.zip.trim() ||
//       !buyerInfo.city.trim()
//     ) {
//       alert("Please fill all buyer information fields");
//       return false;
//     }
//     return true;
//   };

//   const validatePaymentInfo = () => {
//     if (paymentMethod === "card") {
//       if (
//         !formData.cardName.trim() ||
//         !formData.cardNumber.trim() ||
//         !formData.cvv.trim() ||
//         !formData.month.trim() ||
//         !formData.year.trim()
//       ) {
//         alert("Please fill all card details");
//         return false;
//       }
//     }

//     if (paymentMethod === "upi" && !formData.upiId.trim()) {
//       alert("Please enter UPI ID");
//       return false;
//     }

//     if (paymentMethod === "bank" && !buyerInfo.note.trim()) {
//       alert("Please enter payment reference in note field");
//       return false;
//     }

//     return true;
//   };

//   const handlePayment = (e) => {
//     e.preventDefault();

//     if (!validateBuyerInfo()) return;
//     if (!validatePaymentInfo()) return;

//     const user = loggedInUser;
//     const existingBoughtItems = getBoughtItemsByUser(user);

//     if (!fromCart) {
//       const singleItemId =
//         paymentData.itemKey || paymentData.id || paymentData.slug;

//       if (!singleItemId) {
//         alert("Product ID not found");
//         return;
//       }

//       if (existingBoughtItems.includes(singleItemId)) {
//         alert("You already purchased this product");
//         navigate("/buy-items");
//         return;
//       }

//       const updatedBoughtItems = [...new Set([...existingBoughtItems, singleItemId])];
//       setBoughtItemsByUser(user, updatedBoughtItems);

//       window.dispatchEvent(new Event("purchasedUpdated"));

//       alert("Payment successful");
//       navigate("/buy-items");
//       return;
//     }

//     const idsToAdd = cartItems
//       .map((item) => item.id || item.itemKey || item.slug)
//       .filter(Boolean);

//     const updatedBoughtItems = [...new Set([...existingBoughtItems, ...idsToAdd])];

//     setBoughtItemsByUser(user, updatedBoughtItems);
//     setCartItems([]);

//     window.dispatchEvent(new Event("purchasedUpdated"));
//     window.dispatchEvent(new Event("cartUpdated"));

//     alert("Payment successful");
//     navigate("/buy-items");
//   };

//   return (
//     <section className="min-h-screen bg-[#f4f7fb] py-3 sm:py-6 lg:py-8">
//       <div className="mx-auto max-w-[1300px] px-2 sm:px-4 lg:px-6">
//         <div className="mb-4 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-slate-500 sm:mb-6 sm:gap-2 sm:text-sm">
//           <span
//             onClick={() => navigate("/")}
//             className="cursor-pointer hover:text-[#e11d48]"
//           >
//             Home
//           </span>

//           <span>/</span>

//           {fromCart ? (
//             <>
//               <span
//                 onClick={() => navigate("/cart")}
//                 className="cursor-pointer hover:text-[#e11d48]"
//               >
//                 Cart
//               </span>

//               <span>/</span>

//               <span className="font-semibold text-[#1d4ed8]">Payment</span>
//             </>
//           ) : (
//             <>
//               <span
//                 onClick={() =>
//                   paymentData.itemKey
//                     ? navigate(`/dataset/${paymentData.itemKey}`)
//                     : navigate("/")
//                 }
//                 className="max-w-[140px] cursor-pointer truncate hover:text-[#e11d48] sm:max-w-[220px] lg:max-w-none"
//               >
//                 {paymentData.title || "Product"}
//               </span>

//               <span>/</span>

//               <span className="font-semibold text-[#1d4ed8]">Payment</span>
//             </>
//           )}
//         </div>

//         <div className="overflow-hidden rounded-[18px] bg-white shadow-sm sm:rounded-2xl">
//           <div className="border-b border-slate-200 px-2 py-4 sm:px-6 sm:py-6 lg:px-8">
//             <div className="mx-auto flex max-w-[760px] items-start justify-between gap-2 overflow-x-auto pb-1">
//               <StepCircle
//                 completed={true}
//                 active={false}
//                 label="Summary"
//                 onClick={() =>
//                   fromCart
//                     ? navigate("/cart")
//                     : paymentData.itemKey
//                     ? navigate(`/dataset/${paymentData.itemKey}`)
//                     : navigate("/")
//                 }
//               />

//               <StepCircle
//                 completed={true}
//                 active={false}
//                 label="Checkout"
//                 onClick={() => navigate("/cart")}
//               />

//               <StepCircle
//                 completed={false}
//                 active={true}
//                 label="Payment"
//                 onClick={() => navigate("/payment", { state: paymentData })}
//               />

//               <StepCircle
//                 completed={false}
//                 active={false}
//                 label="Done"
//                 onClick={() => navigate("/buy-items")}
//               />
//             </div>
//           </div>

//           <form
//             onSubmit={handlePayment}
//             className="px-2 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8"
//           >
//             <div className="grid gap-4 md:gap-6 lg:grid-cols-[1.15fr_0.85fr] xl:grid-cols-[1.2fr_0.8fr] xl:gap-8">
//               <div>
//                 <div className="rounded-[18px] border border-slate-200 bg-white p-3 sm:rounded-2xl sm:p-5 lg:p-6">
//                   <h2 className="text-lg font-bold text-[#1d4ed8] sm:text-2xl">
//                     Buyer Information
//                   </h2>
//                   <p className="mt-1 text-xs text-slate-500 sm:text-sm">
//                     Enter customer details for order confirmation
//                   </p>

//                   <div className="mt-4 grid gap-3 sm:mt-6 sm:gap-4 sm:grid-cols-2">
//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         First Name
//                       </label>
//                       <input
//                         type="text"
//                         name="firstName"
//                         value={buyerInfo.firstName}
//                         onChange={handleBuyerChange}
//                         className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         Last Name
//                       </label>
//                       <input
//                         type="text"
//                         name="lastName"
//                         value={buyerInfo.lastName}
//                         onChange={handleBuyerChange}
//                         className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         Email
//                       </label>
//                       <input
//                         type="email"
//                         name="email"
//                         value={buyerInfo.email}
//                         onChange={handleBuyerChange}
//                         className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         Phone Number
//                       </label>
//                       <input
//                         type="text"
//                         name="phone"
//                         value={buyerInfo.phone}
//                         onChange={handleBuyerChange}
//                         className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         Address
//                       </label>
//                       <input
//                         type="text"
//                         name="address"
//                         value={buyerInfo.address}
//                         onChange={handleBuyerChange}
//                         className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         State
//                       </label>
//                       <input
//                         type="text"
//                         name="state"
//                         value={buyerInfo.state}
//                         onChange={handleBuyerChange}
//                         className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         ZIP Code
//                       </label>
//                       <input
//                         type="text"
//                         name="zip"
//                         value={buyerInfo.zip}
//                         onChange={handleBuyerChange}
//                         className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         City
//                       </label>
//                       <input
//                         type="text"
//                         name="city"
//                         value={buyerInfo.city}
//                         onChange={handleBuyerChange}
//                         className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                         Note
//                       </label>
//                       <textarea
//                         name="note"
//                         rows="4"
//                         value={buyerInfo.note}
//                         onChange={handleBuyerChange}
//                         className="w-full min-w-0 rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-[#1d4ed8] sm:px-4"
//                         placeholder="Any special note or payment reference..."
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-4 sm:space-y-6">
//                 <div className="rounded-[18px] border border-slate-200 bg-white p-3 sm:rounded-2xl sm:p-5 lg:p-6">
//                   <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
//                     <div className="min-w-0">
//                       <h2 className="text-lg font-bold text-[#1d4ed8] sm:text-2xl">
//                         Payment Method
//                       </h2>
//                       <p className="mt-1 text-xs text-slate-500 sm:text-sm">
//                         {orderTitle}
//                       </p>
//                     </div>

//                     <div className="w-full rounded-xl bg-[#f1f5f9] px-3 py-3 text-left sm:w-auto sm:min-w-[120px] sm:px-4 sm:text-right">
//                       <p className="text-[10px] font-semibold uppercase text-slate-500 sm:text-xs">
//                         Total
//                       </p>
//                       <p className="mt-1 text-lg font-bold text-[#e11d48] sm:text-xl">
//                         {finalPrice}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-4 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-3 sm:gap-3">
//                     <button
//                       type="button"
//                       onClick={() => setPaymentMethod("card")}
//                       className={`rounded-xl border p-3 text-center ${
//                         paymentMethod === "card"
//                           ? "border-[#e11d48] bg-rose-50"
//                           : "border-slate-200 bg-white"
//                       }`}
//                     >
//                       <CreditCard className="mx-auto h-5 w-5 text-[#1d4ed8] sm:h-7 sm:w-7" />
//                       <p className="mt-1.5 text-xs font-semibold sm:mt-2 sm:text-sm">Card</p>
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => setPaymentMethod("upi")}
//                       className={`rounded-xl border p-3 text-center ${
//                         paymentMethod === "upi"
//                           ? "border-[#e11d48] bg-rose-50"
//                           : "border-slate-200 bg-white"
//                       }`}
//                     >
//                       <Smartphone className="mx-auto h-5 w-5 text-[#1d4ed8] sm:h-7 sm:w-7" />
//                       <p className="mt-1.5 text-xs font-semibold sm:mt-2 sm:text-sm">UPI</p>
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => setPaymentMethod("bank")}
//                       className={`rounded-xl border p-3 text-center ${
//                         paymentMethod === "bank"
//                           ? "border-[#e11d48] bg-rose-50"
//                           : "border-slate-200 bg-white"
//                       }`}
//                     >
//                       <Landmark className="mx-auto h-5 w-5 text-[#1d4ed8] sm:h-7 sm:w-7" />
//                       <p className="mt-1.5 text-xs font-semibold sm:mt-2 sm:text-sm">Bank</p>
//                     </button>
//                   </div>

//                   <div className="mt-4 sm:mt-6">
//                     {paymentMethod === "card" && (
//                       <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
//                         <div className="sm:col-span-2">
//                           <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                             Name on Card
//                           </label>
//                           <input
//                             type="text"
//                             name="cardName"
//                             value={formData.cardName}
//                             onChange={handlePaymentFieldChange}
//                             className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                           />
//                         </div>

//                         <div className="sm:col-span-2">
//                           <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                             Card Number
//                           </label>
//                           <input
//                             type="text"
//                             name="cardNumber"
//                             value={formData.cardNumber}
//                             onChange={handlePaymentFieldChange}
//                             placeholder="0000 0000 0000 0000"
//                             className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                           />
//                         </div>

//                         <div>
//                           <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                             CVV
//                           </label>
//                           <input
//                             type="password"
//                             name="cvv"
//                             value={formData.cvv}
//                             onChange={handlePaymentFieldChange}
//                             className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                           />
//                         </div>

//                         <div className="grid grid-cols-2 gap-2 sm:gap-3">
//                           <div>
//                             <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                               Month
//                             </label>
//                             <input
//                               type="text"
//                               name="month"
//                               value={formData.month}
//                               onChange={handlePaymentFieldChange}
//                               placeholder="08"
//                               className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                             />
//                           </div>

//                           <div>
//                             <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                               Year
//                             </label>
//                             <input
//                               type="text"
//                               name="year"
//                               value={formData.year}
//                               onChange={handlePaymentFieldChange}
//                               placeholder="2026"
//                               className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                             />
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     {paymentMethod === "upi" && (
//                       <div>
//                         <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
//                           UPI ID
//                         </label>
//                         <input
//                           type="text"
//                           name="upiId"
//                           value={formData.upiId}
//                           onChange={handlePaymentFieldChange}
//                           placeholder="example@upi"
//                           className="h-10 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#1d4ed8] sm:h-12 sm:px-4"
//                         />
//                       </div>
//                     )}

//                     {paymentMethod === "bank" && (
//                       <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
//                         <p className="text-sm font-semibold text-slate-900">
//                           Bank Transfer Details
//                         </p>
//                         <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
//                           Transfer the amount and add the transaction reference
//                           in the note field. After confirmation, product access
//                           will be available in your bought items section.
//                         </p>
//                       </div>
//                     )}
//                   </div>

//                   <button
//                     type="submit"
//                     className="mt-5 hidden h-10 w-full items-center justify-center rounded-xl bg-[#e11d48] px-4 text-sm font-bold text-white transition hover:bg-[#be123c] lg:flex lg:h-12 lg:px-6"
//                   >
//                     Place Order
//                   </button>
//                 </div>

//                 <div className="rounded-[18px] border border-slate-200 bg-white p-3 sm:rounded-2xl sm:p-5 lg:p-6">
//                   <h3 className="text-base font-bold text-[#1d4ed8] sm:text-lg">
//                     Order Summary
//                   </h3>

//                   <div className="mt-3 space-y-3 sm:mt-4">
//                     {fromCart ? (
//                       cartItems.length > 0 ? (
//                         cartItems.map((item, index) => (
//                           <div
//                             key={item.id || item.slug || index}
//                             className="flex items-start justify-between gap-2 rounded-xl bg-[#f8fafc] p-3"
//                           >
//                             <div className="min-w-0">
//                               <p className="truncate text-sm font-semibold text-slate-900">
//                                 {item.title}
//                               </p>
//                               <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
//                                 Qty: {item.quantity || 1}
//                               </p>
//                             </div>
//                             <p className="shrink-0 text-sm font-bold text-[#1d4ed8]">
//                               ₹ {(getNumericPrice(item.price) * (item.quantity || 1)).toFixed(2)}
//                             </p>
//                           </div>
//                         ))
//                       ) : (
//                         <p className="text-sm text-slate-500">No cart items found.</p>
//                       )
//                     ) : (
//                       <div className="flex items-start gap-3 rounded-xl bg-[#f8fafc] p-3 sm:p-4">
//                         <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-20 sm:w-20">
//                           {paymentData.image ? (
//                             <img
//                               src={paymentData.image}
//                               alt={paymentData.title || "Product"}
//                               className="h-full w-full object-cover"
//                             />
//                           ) : null}
//                         </div>
//                         <div className="min-w-0">
//                           <p className="text-sm font-semibold text-slate-900">
//                             {paymentData.title || "Selected Product"}
//                           </p>
//                           <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
//                             {paymentData.mode === "preview-unlock"
//                               ? "Unlock full dataset"
//                               : "Direct product purchase"}
//                           </p>
//                           <p className="mt-2 text-sm font-bold text-[#1d4ed8]">
//                             ₹ {getNumericPrice(paymentData.price).toFixed(2)}
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   <div className="mt-4 border-t border-dashed border-slate-300 pt-4 sm:mt-5">
//                     <div className="flex items-center justify-between text-sm">
//                       <span className="text-slate-600">Subtotal</span>
//                       <span className="font-medium text-slate-900">
//                         ₹ {subtotal.toFixed(2)}
//                       </span>
//                     </div>
//                     <div className="mt-2 flex items-center justify-between text-sm">
//                       <span className="text-slate-600">Platform Fee</span>
//                       <span className="font-medium text-slate-900">
//                         ₹ {platformFee.toFixed(2)}
//                       </span>
//                     </div>
//                     <div className="mt-3 flex items-center justify-between">
//                       <span className="text-sm font-bold text-slate-900 sm:text-base">
//                         Total
//                       </span>
//                       <span className="text-base font-bold text-[#e11d48] sm:text-lg">
//                         {finalPrice}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="h-20 lg:hidden" />
//           </form>
//         </div>
//       </div>

//       <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-3 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
//         <div className="mx-auto flex max-w-[1300px] items-center justify-between gap-3">
//           <div className="min-w-0">
//             <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
//               Total
//             </p>
//             <p className="truncate text-lg font-bold text-[#e11d48]">
//               {finalPrice}
//             </p>
//           </div>

//           <button
//             type="submit"
//             form={undefined}
//             onClick={handlePayment}
//             className="flex h-11 min-w-[150px] items-center justify-center rounded-xl bg-[#e11d48] px-5 text-sm font-bold text-white transition hover:bg-[#be123c]"
//           >
//             Place Order
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }


















import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  CreditCard,
  Smartphone,
  Landmark,
  CheckCircle2,
} from "lucide-react";
import { getCurrentUser } from "../utils/storage";

function getCartItems() {
  try {
    return JSON.parse(localStorage.getItem("cartItems") || "[]");
  } catch {
    return [];
  }
}

function setCartItems(items) {
  localStorage.setItem("cartItems", JSON.stringify(items));
}

function getUserBoughtKey(user) {
  if (!user?.email) return "bought_guest";
  return `bought_${user.email}`;
}

function getBoughtItemsByUser(user) {
  try {
    return JSON.parse(localStorage.getItem(getUserBoughtKey(user)) || "[]");
  } catch {
    return [];
  }
}

function setBoughtItemsByUser(user, items) {
  localStorage.setItem(getUserBoughtKey(user), JSON.stringify(items));
  localStorage.setItem("purchasedItems", JSON.stringify(items));
}

function getNumericPrice(price) {
  return Number(String(price || "0").replace(/[^\d.]/g, "")) || 0;
}

function StepCircle({ active, completed, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-w-[52px] shrink-0 flex-col items-center text-center sm:min-w-[58px]"
    >
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full border-2 sm:h-9 sm:w-9 lg:h-10 lg:w-10 ${
          completed || active
            ? "border-[#e11d48] bg-[#e11d48] text-white"
            : "border-slate-300 bg-white text-slate-400"
        }`}
      >
        {completed ? <CheckCircle2 className="h-3.5 w-3.5 sm:h-4.5 sm:w-4.5" /> : null}
      </div>

      <span
        className={`mt-1 text-[9px] font-semibold leading-4 sm:mt-2 sm:text-[11px] lg:text-xs ${
          completed || active ? "text-slate-900" : "text-slate-400"
        }`}
      >
        {label}
      </span>
    </button>
  );
}

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const paymentData = location.state || {};

  const fromCart =
    Boolean(paymentData.fromCart) ||
    (Array.isArray(paymentData.cartItems) && paymentData.cartItems.length > 0);

  const [paymentMethod, setPaymentMethod] = useState("card");

  const cartItems = useMemo(() => {
    if (Array.isArray(paymentData.cartItems) && paymentData.cartItems.length > 0) {
      return paymentData.cartItems;
    }
    return getCartItems();
  }, [paymentData.cartItems]);

  const loggedInUser = useMemo(() => {
    const userFromStorage = getCurrentUser?.();
    if (userFromStorage) return userFromStorage;

    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  }, []);

  const [buyerInfo, setBuyerInfo] = useState({
    firstName: loggedInUser.name ? loggedInUser.name.split(" ")[0] : "",
    lastName: loggedInUser.name
      ? loggedInUser.name.split(" ").slice(1).join(" ")
      : "",
    email: loggedInUser.email || "",
    phone: loggedInUser.mobile || "",
    address: "",
    state: "",
    zip: "",
    city: "",
    note: "",
  });

  const [formData, setFormData] = useState({
    cardName: loggedInUser.name || "",
    cardNumber: "",
    cvv: "",
    month: "",
    year: "",
    upiId: "",
  });

  const orderTitle = fromCart
    ? `${cartItems.length} item${cartItems.length === 1 ? "" : "s"} from cart`
    : paymentData.title || "Selected Product";

  const subtotal = useMemo(() => {
    if (typeof paymentData.subtotal === "number") {
      return paymentData.subtotal;
    }

    if (fromCart) {
      return cartItems.reduce(
        (sum, item) => sum + getNumericPrice(item.price) * (item.quantity || 1),
        0
      );
    }

    return getNumericPrice(paymentData.price);
  }, [paymentData.subtotal, fromCart, cartItems, paymentData.price]);

  const platformFee =
    typeof paymentData.platformFee === "number"
      ? paymentData.platformFee
      : subtotal > 0
      ? 29
      : 0;

  const totalAmount =
    typeof paymentData.total === "number"
      ? paymentData.total
      : subtotal + platformFee;

  const finalPrice = `₹ ${totalAmount.toFixed(2)}`;

  const handleBuyerChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === "phone") {
      nextValue = value.replace(/\D/g, "").slice(0, 10);
    }

    if (name === "zip") {
      nextValue = value.replace(/\D/g, "").slice(0, 6);
    }

    setBuyerInfo((prev) => ({
      ...prev,
      [name]: nextValue,
    }));
  };

  const handlePaymentFieldChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === "cardNumber") {
      nextValue = value.replace(/\D/g, "").slice(0, 16);
    }

    if (name === "cvv") {
      nextValue = value.replace(/\D/g, "").slice(0, 3);
    }

    if (name === "month") {
      nextValue = value.replace(/\D/g, "").slice(0, 2);
    }

    if (name === "year") {
      nextValue = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));
  };

  const validateBuyerInfo = () => {
    if (
      !buyerInfo.firstName.trim() ||
      !buyerInfo.lastName.trim() ||
      !buyerInfo.email.trim() ||
      !buyerInfo.phone.trim() ||
      !buyerInfo.address.trim() ||
      !buyerInfo.state.trim() ||
      !buyerInfo.zip.trim() ||
      !buyerInfo.city.trim()
    ) {
      alert("Please fill all buyer information fields");
      return false;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerInfo.email);
    if (!emailValid) {
      alert("Please enter a valid email address");
      return false;
    }

    if (buyerInfo.phone.length !== 10) {
      alert("Please enter a valid 10 digit phone number");
      return false;
    }

    if (buyerInfo.zip.length < 4) {
      alert("Please enter a valid ZIP code");
      return false;
    }

    return true;
  };

  const validatePaymentInfo = () => {
    if (paymentMethod === "card") {
      if (
        !formData.cardName.trim() ||
        !formData.cardNumber.trim() ||
        !formData.cvv.trim() ||
        !formData.month.trim() ||
        !formData.year.trim()
      ) {
        alert("Please fill all card details");
        return false;
      }

      if (formData.cardNumber.length !== 16) {
        alert("Card number must be 16 digits");
        return false;
      }

      if (formData.cvv.length !== 3) {
        alert("CVV must be 3 digits");
        return false;
      }

      const monthNum = Number(formData.month);
      if (monthNum < 1 || monthNum > 12) {
        alert("Please enter a valid expiry month");
        return false;
      }

      if (formData.year.length !== 4) {
        alert("Please enter a valid expiry year");
        return false;
      }
    }

    if (paymentMethod === "upi") {
      if (!formData.upiId.trim()) {
        alert("Please enter UPI ID");
        return false;
      }

      const upiValid = /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(formData.upiId.trim());
      if (!upiValid) {
        alert("Please enter a valid UPI ID");
        return false;
      }
    }

    if (paymentMethod === "bank" && !buyerInfo.note.trim()) {
      alert("Please enter payment reference in note field");
      return false;
    }

    return true;
  };

  const getDetailsPagePath = () => {
    if (paymentData.itemKey) return `/dataset/${paymentData.itemKey}`;
    if (paymentData.slug) return `/category/${paymentData.slug}`;
    return "/";
  };

  const handlePayment = (e) => {
    e.preventDefault();

    if (!validateBuyerInfo()) return;
    if (!validatePaymentInfo()) return;

    const user = loggedInUser;
    const existingBoughtItems = getBoughtItemsByUser(user);

    if (fromCart && cartItems.length === 0) {
      alert("No cart items found");
      return;
    }

    if (!fromCart) {
      const singleItemId =
        paymentData.itemKey || paymentData.id || paymentData.slug;

      if (!singleItemId) {
        alert("Product ID not found");
        return;
      }

      if (existingBoughtItems.includes(singleItemId)) {
        alert("You already purchased this product");
        navigate("/buy-items");
        return;
      }

      const updatedBoughtItems = [...new Set([...existingBoughtItems, singleItemId])];
      setBoughtItemsByUser(user, updatedBoughtItems);

      window.dispatchEvent(new Event("purchasedUpdated"));

      alert("Payment successful");
      navigate("/buy-items");
      return;
    }

    const idsToAdd = cartItems
      .map((item) => item.id || item.itemKey || item.slug)
      .filter(Boolean);

    if (idsToAdd.length === 0) {
      alert("No valid items found for purchase");
      return;
    }

    const updatedBoughtItems = [...new Set([...existingBoughtItems, ...idsToAdd])];

    setBoughtItemsByUser(user, updatedBoughtItems);
    setCartItems([]);

    window.dispatchEvent(new Event("purchasedUpdated"));
    window.dispatchEvent(new Event("cartUpdated"));

    alert("Payment successful");
    navigate("/buy-items");
  };

  return (
    <section className="min-h-screen bg-[#f4f7fb] py-2 sm:py-4 lg:py-6">
      <div className="mx-auto max-w-[1180px] px-2 sm:px-4 lg:px-5">
        <div className="mb-3 flex flex-wrap items-center gap-1 text-[10px] font-medium text-slate-500 sm:mb-5 sm:gap-2 sm:text-xs lg:text-sm">
          <span
            onClick={() => navigate("/")}
            className="cursor-pointer hover:text-[#e11d48]"
          >
            Home
          </span>

          <span>/</span>

          {fromCart ? (
            <>
              <span
                onClick={() => navigate("/cart")}
                className="cursor-pointer hover:text-[#e11d48]"
              >
                Cart
              </span>

              <span>/</span>

              <span className="font-semibold text-[#1d4ed8]">Payment</span>
            </>
          ) : (
            <>
              <span
                onClick={() => navigate(getDetailsPagePath())}
                className="max-w-[130px] cursor-pointer truncate hover:text-[#e11d48] sm:max-w-[200px] lg:max-w-none"
              >
                {paymentData.title || "Product"}
              </span>

              <span>/</span>

              <span className="font-semibold text-[#1d4ed8]">Payment</span>
            </>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-slate-200 px-2 py-3 sm:px-4 sm:py-5 lg:px-6">
            <div className="mx-auto flex max-w-[700px] items-start justify-between gap-2 overflow-x-auto pb-1">
              <StepCircle
                completed={true}
                active={false}
                label="Summary"
                onClick={() =>
                  fromCart ? navigate("/cart") : navigate(getDetailsPagePath())
                }
              />

              <StepCircle
                completed={true}
                active={false}
                label="Checkout"
                onClick={() =>
                  fromCart ? navigate("/cart") : navigate(getDetailsPagePath())
                }
              />

              <StepCircle
                completed={false}
                active={true}
                label="Payment"
                onClick={() => navigate("/payment", { state: paymentData })}
              />

              <StepCircle
                completed={false}
                active={false}
                label="Done"
                onClick={() => navigate("/buy-items")}
              />
            </div>
          </div>

          <form
            id="payment-form"
            onSubmit={handlePayment}
            className="px-2 py-3 sm:px-4 sm:py-5 lg:px-6 lg:py-6"
          >
            <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1.08fr_0.92fr] xl:grid-cols-[1.1fr_0.9fr] xl:gap-6">
              <div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:rounded-2xl sm:p-4 lg:p-5">
                  <h2 className="text-base font-bold text-[#1d4ed8] sm:text-xl lg:text-2xl">
                    Buyer Information
                  </h2>
                  <p className="mt-1 text-[11px] text-slate-500 sm:text-xs lg:text-sm">
                    Enter customer details for order confirmation
                  </p>

                  <div className="mt-4 grid gap-2.5 sm:mt-5 sm:gap-3 lg:gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={buyerInfo.firstName}
                        onChange={handleBuyerChange}
                        className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={buyerInfo.lastName}
                        onChange={handleBuyerChange}
                        className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={buyerInfo.email}
                        onChange={handleBuyerChange}
                        className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        name="phone"
                        value={buyerInfo.phone}
                        onChange={handleBuyerChange}
                        className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={buyerInfo.address}
                        onChange={handleBuyerChange}
                        className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={buyerInfo.state}
                        onChange={handleBuyerChange}
                        className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        name="zip"
                        value={buyerInfo.zip}
                        onChange={handleBuyerChange}
                        className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={buyerInfo.city}
                        onChange={handleBuyerChange}
                        className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                        Note
                      </label>
                      <textarea
                        name="note"
                        rows="4"
                        value={buyerInfo.note}
                        onChange={handleBuyerChange}
                        className="w-full min-w-0 rounded-lg border border-slate-300 px-3 py-2.5 text-xs outline-none focus:border-[#1d4ed8] sm:text-sm"
                        placeholder="Any special note or payment reference..."
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 lg:space-y-5">
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:rounded-2xl sm:p-4 lg:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-[#1d4ed8] sm:text-xl lg:text-2xl">
                        Payment Method
                      </h2>
                      <p className="mt-1 text-[11px] text-slate-500 sm:text-xs lg:text-sm">
                        {orderTitle}
                      </p>
                    </div>

                    <div className="w-full rounded-xl bg-[#f1f5f9] px-3 py-2.5 text-left sm:w-auto sm:min-w-[110px] sm:px-4 sm:text-right">
                      <p className="text-[10px] font-semibold uppercase text-slate-500">
                        Total
                      </p>
                      <p className="mt-1 text-base font-bold text-[#e11d48] sm:text-lg lg:text-xl">
                        {finalPrice}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`rounded-lg border p-2.5 text-center sm:rounded-xl sm:p-3 ${
                        paymentMethod === "card"
                          ? "border-[#e11d48] bg-rose-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <CreditCard className="mx-auto h-4 w-4 text-[#1d4ed8] sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                      <p className="mt-1 text-[10px] font-semibold sm:text-xs lg:mt-1.5 lg:text-sm">
                        Card
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("upi")}
                      className={`rounded-lg border p-2.5 text-center sm:rounded-xl sm:p-3 ${
                        paymentMethod === "upi"
                          ? "border-[#e11d48] bg-rose-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <Smartphone className="mx-auto h-4 w-4 text-[#1d4ed8] sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                      <p className="mt-1 text-[10px] font-semibold sm:text-xs lg:mt-1.5 lg:text-sm">
                        UPI
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("bank")}
                      className={`rounded-lg border p-2.5 text-center sm:rounded-xl sm:p-3 ${
                        paymentMethod === "bank"
                          ? "border-[#e11d48] bg-rose-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <Landmark className="mx-auto h-4 w-4 text-[#1d4ed8] sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                      <p className="mt-1 text-[10px] font-semibold sm:text-xs lg:mt-1.5 lg:text-sm">
                        Bank
                      </p>
                    </button>
                  </div>

                  <div className="mt-4 sm:mt-5">
                    {paymentMethod === "card" && (
                      <div className="grid gap-2.5 sm:gap-3 lg:gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                            Name on Card
                          </label>
                          <input
                            type="text"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handlePaymentFieldChange}
                            className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                            Card Number
                          </label>
                          <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handlePaymentFieldChange}
                            placeholder="0000000000000000"
                            className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                            CVV
                          </label>
                          <input
                            type="password"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handlePaymentFieldChange}
                            className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:gap-3">
                          <div>
                            <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                              Month
                            </label>
                            <input
                              type="text"
                              name="month"
                              value={formData.month}
                              onChange={handlePaymentFieldChange}
                              placeholder="08"
                              className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                            />
                          </div>

                          <div>
                            <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                              Year
                            </label>
                            <input
                              type="text"
                              name="year"
                              value={formData.year}
                              onChange={handlePaymentFieldChange}
                              placeholder="2026"
                              className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === "upi" && (
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-slate-700 sm:text-xs lg:mb-2 lg:text-sm">
                          UPI ID
                        </label>
                        <input
                          type="text"
                          name="upiId"
                          value={formData.upiId}
                          onChange={handlePaymentFieldChange}
                          placeholder="example@upi"
                          className="h-9 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-xs outline-none focus:border-[#1d4ed8] sm:h-10 sm:text-sm lg:h-11"
                        />
                      </div>
                    )}

                    {paymentMethod === "bank" && (
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:rounded-xl sm:p-4">
                        <p className="text-sm font-semibold text-slate-900">
                          Bank Transfer Details
                        </p>
                        <p className="mt-2 text-[11px] leading-5 text-slate-600 sm:text-xs lg:text-sm lg:leading-6">
                          Transfer the amount and add the transaction reference
                          in the note field. After confirmation, product access
                          will be available in your bought items section.
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-5 hidden h-10 w-full items-center justify-center rounded-xl bg-[#e11d48] px-4 text-sm font-bold text-white transition hover:bg-[#be123c] lg:flex lg:h-11"
                  >
                    Place Order
                  </button>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:rounded-2xl sm:p-4 lg:p-5">
                  <h3 className="text-sm font-bold text-[#1d4ed8] sm:text-base lg:text-lg">
                    Order Summary
                  </h3>

                  <div className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
                    {fromCart ? (
                      cartItems.length > 0 ? (
                        cartItems.map((item, index) => (
                          <div
                            key={item.id || item.slug || index}
                            className="flex items-start justify-between gap-2 rounded-lg bg-[#f8fafc] p-2.5 sm:rounded-xl sm:p-3"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-slate-900 sm:text-sm">
                                {item.title}
                              </p>
                              <p className="mt-1 text-[10px] text-slate-500 sm:text-[11px] lg:text-xs">
                                Qty: {item.quantity || 1}
                              </p>
                            </div>
                            <p className="shrink-0 text-xs font-bold text-[#1d4ed8] sm:text-sm">
                              ₹ {(getNumericPrice(item.price) * (item.quantity || 1)).toFixed(2)}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-slate-500 sm:text-sm">No cart items found.</p>
                      )
                    ) : (
                      <div className="flex items-start gap-2.5 rounded-lg bg-[#f8fafc] p-2.5 sm:rounded-xl sm:gap-3 sm:p-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:h-16 sm:w-16 lg:h-18 lg:w-18">
                          {paymentData.image ? (
                            <img
                              src={paymentData.image}
                              alt={paymentData.title || "Product"}
                              className="h-full w-full object-cover"
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 sm:text-sm">
                            {paymentData.title || "Selected Product"}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-500 sm:text-[11px] lg:text-xs">
                            {paymentData.mode === "preview-unlock"
                              ? "Unlock full dataset"
                              : "Direct product purchase"}
                          </p>
                          <p className="mt-2 text-xs font-bold text-[#1d4ed8] sm:text-sm">
                            ₹ {getNumericPrice(paymentData.price).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 border-t border-dashed border-slate-300 pt-4">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-slate-600">Subtotal</span>
                      <span className="font-medium text-slate-900">
                        ₹ {subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-slate-600">Platform Fee</span>
                      <span className="font-medium text-slate-900">
                        ₹ {platformFee.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900 sm:text-base">
                        Total
                      </span>
                      <span className="text-base font-bold text-[#e11d48] sm:text-lg">
                        {finalPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-20 lg:hidden" />
          </form>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-3 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              Total
            </p>
            <p className="truncate text-base font-bold text-[#e11d48] sm:text-lg">
              {finalPrice}
            </p>
          </div>

          <button
            type="submit"
            form="payment-form"
            className="flex h-10 min-w-[135px] items-center justify-center rounded-xl bg-[#e11d48] px-4 text-sm font-bold text-white transition hover:bg-[#be123c] sm:h-11 sm:min-w-[150px] sm:px-5"
          >
            Place Order
          </button>
        </div>
      </div>
    </section>
  );
}