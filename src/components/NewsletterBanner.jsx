


// import { useState } from "react";

// export default function NewsletterBanner({ selectedCategory = "Real Estate" }) {
//   const [value, setValue] = useState("");

//   const handleSubmit = () => {
//     if (!value) {
//       alert("Please enter email or phone number");
//       return;
//     }

//     const isEmail = value.includes("@");
//     const isPhone = /^[0-9]{10}$/.test(value);

//     if (!isEmail && !isPhone) {
//       alert("Enter valid email or 10-digit number");
//       return;
//     }

//     alert("Subscribed successfully!");
//     setValue("");
//   };

//   return (
//     <section className="w-full bg-white px-0 py-5 sm:px-0"> {/* ↓ reduced */}
//       <div className="mx-auto">

//         {/* MAIN BOX */}
//         <div className="relative overflow-hidden rounded-[24px] border border-[#e2e8f0] bg-[#f8fbff] px-6 py-6 text-center shadow-sm sm:px-10"> {/* ↓ reduced */}

//           {/* DESIGN ELEMENTS (smaller) */}
//           <div className="absolute -top-8 right-10 h-24 w-24 rounded-full bg-[#eff6ff] opacity-70" />
//           <div className="absolute -bottom-8 left-10 h-16 w-16 rounded-full bg-[#fff1f2] opacity-70" />

//           {/* CONTENT */}
//           <div className="relative z-10 mx-auto max-w-[550px]"> {/* ↓ reduced */}
            
//             <h2 className="text-[22px] font-bold text-[#1f2340] sm:text-[28px]"> {/* ↓ reduced */}
//               Get Latest Dataset Updates
//             </h2>

//             <p className="mt-2 text-[13px] leading-6 text-[#64748b]"> {/* ↓ reduced */}
//               Subscribe to receive newly added business datasets, verified data,
//               and special offers directly from admin.
//             </p>

//             {/* TAGS */}
//             <p className="mt-1 text-[11px] font-semibold tracking-wide text-[#dc2626]">
//               Real Estate • Hostels • Overseas • Hospitals • Education
//             </p>

//             {/* INPUT */}
//             <div className="mt-4 flex overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-sm"> {/* ↓ reduced */}
//               <input
//                 type="text"
//                 value={value}
//                 onChange={(e) => setValue(e.target.value)}
//                 placeholder="Enter email or phone number"
//                 className="h-[44px] flex-1 px-4 text-sm text-[#1f2340] placeholder:text-[#94a3b8] outline-none"
//               />

//               <button
//                 onClick={handleSubmit}
//                 className="h-[44px] px-5 bg-[#dc2626] text-white text-sm font-semibold transition hover:bg-[#b91c1c]"
//               >
//                 Subscribe
//               </button>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }







import { useState } from "react";

export default function NewsletterBanner({ selectedCategory = "Real Estate" }) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (!value.trim()) {
      alert("Please enter email or phone number");
      return;
    }

    const isEmail = value.includes("@");
    const isPhone = /^[0-9]{10}$/.test(value.trim());

    if (!isEmail && !isPhone) {
      alert("Enter valid email or 10 digit number");
      return;
    }

    alert("Subscribed successfully!");
    setValue("");
  };

  return (
    <section className="w-full bg-white px-4 py-6 sm:px-6 sm:py-8 md:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="relative overflow-hidden rounded-[20px] border border-[#e2e8f0] bg-[#f8fbff] px-4 py-6 text-center shadow-sm sm:rounded-[24px] sm:px-6 sm:py-8 md:px-10 md:py-10">
          <div className="absolute -top-10 right-4 h-20 w-20 rounded-full bg-[#eff6ff] opacity-70 sm:right-10 sm:h-24 sm:w-24" />
          <div className="absolute -bottom-8 left-4 h-14 w-14 rounded-full bg-[#fff1f2] opacity-70 sm:left-10 sm:h-16 sm:w-16" />

          <div className="relative z-10 mx-auto w-full max-w-[720px]">
            <h2 className="text-[20px] font-bold leading-snug text-[#1f2340] sm:text-[24px] md:text-[28px] lg:text-[32px]">
              Get Latest Dataset Updates
            </h2>

            <p className="mt-2 text-[13px] leading-6 text-[#64748b] sm:text-[14px] md:text-[15px]">
              Subscribe to receive newly added business datasets, verified data,
              and special offers directly from admin.
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] font-semibold tracking-wide text-[#dc2626] sm:text-[12px]">
              <span>Real Estate</span>
              <span>Hostels</span>
              <span>Overseas</span>
              <span>Hospitals</span>
              <span>Education</span>
            </div>

            <p className="mt-2 text-[12px] text-[#475569] sm:text-[13px]">
              Selected category:{" "}
              <span className="font-semibold text-[#1f2340]">
                {selectedCategory}
              </span>
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-stretch sm:gap-0 sm:overflow-hidden sm:rounded-xl sm:border sm:border-[#e2e8f0] sm:bg-white sm:shadow-sm">
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Enter email or phone number"
                className="h-[46px] w-full rounded-xl border border-[#e2e8f0] bg-white px-4 text-sm text-[#1f2340] placeholder:text-[#94a3b8] outline-none sm:h-[50px] sm:flex-1 sm:rounded-none sm:border-0 sm:text-[14px] md:text-[15px]"
              />

              <button
                onClick={handleSubmit}
                className="h-[46px] w-full rounded-xl bg-[#dc2626] px-5 text-sm font-semibold text-white transition hover:bg-[#b91c1c] sm:h-[50px] sm:w-auto sm:min-w-[140px] sm:rounded-none sm:text-[14px] md:min-w-[160px] md:text-[15px]"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}