// import React from "react";
// import { Globe } from "lucide-react";

// const topColumns = [
//   {
//     title: "Get to Know Us",
//     links: ["About Us", "Careers", "Press Releases", "Data Science"],
//   },
//   {
//     title: "Connect with Us",
//     links: ["Facebook", "Twitter", "Instagram"],
//   },
//   {
//     title: "Make Money with Us",
//     links: [
//       "Sell on Justklick",
//       "Seller Dashboard",
//       "Protect and Build Your Brand",
//       "Advertise Your Data",
//       "Supply to Justklick",
//       "Become an Affiliate",
//       "Fulfilment by Justklick",
//     ],
//   },
//   {
//     title: "Let Us Help You",
//     links: [
//       "Your Account",
//       "Returns Centre",
//       "Recalls and Product Safety",
//       "100% Purchase Protection",
//       "Justklick App Download",
//       "Help",
//     ],
//   },
// ];

// const bottomLinks = [
//   {
//     title: "Real Estate",
//     subtitle: "Builders, plots, villas",
//   },
//   {
//     title: "Hospitals",
//     subtitle: "Clinics and health data",
//   },
//   {
//     title: "Education",
//     subtitle: "Schools and colleges",
//   },
//   {
//     title: "Hostels",
//     subtitle: "Rooms and lodging data",
//   },
//   {
//     title: "Overseas",
//     subtitle: "Consultants and study abroad",
//   },
//   {
//     title: "Marketplace",
//     subtitle: "B2B services and leads",
//   },
//   {
//     title: "Analytics",
//     subtitle: "Business reports and insights",
//   },
//   {
//     title: "Mobile App",
//     subtitle: "Shop on Justklick",
//   },
//   {
//     title: "Seller Hub",
//     subtitle: "Manage listings and sales",
//   },
//   {
//     title: "Support",
//     subtitle: "Help centre and contact",
//   },
// ];

// function Footer() {
//   const handleBackToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="mt-10 w-full overflow-x-hidden bg-[#232F3E] text-white">
//       <button
//         type="button"
//         onClick={handleBackToTop}
//         className="w-full bg-[#37475A] px-4 py-3 text-center text-sm font-semibold transition hover:bg-[#415164] sm:py-4"
//       >
//         Back to top
//       </button>

//       <div className="border-b border-white/10">
//         <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 md:px-8 lg:px-10">
//           <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4">
//             {topColumns.map((column) => (
//               <div key={column.title} className="min-w-0">
//                 <h3 className="mb-3 text-[13px] font-bold text-white sm:mb-4 sm:text-[14px] md:text-[15px]">
//                   {column.title}
//                 </h3>

//                 <div className="space-y-2 sm:space-y-2.5">
//                   {column.links.map((link) => (
//                     <a
//                       key={link}
//                       href="/"
//                       className="block text-[11px] leading-5 text-[#DDD] transition hover:underline sm:text-[12px] md:text-[13px]"
//                     >
//                       {link}
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="border-b border-white/10">
//         <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-center gap-3 px-4 py-6 sm:px-6 md:flex-row md:flex-wrap md:gap-4 md:px-8 lg:px-10">
//           <div className="flex items-center gap-2">
//             <div className="flex h-9 w-11 items-center justify-center rounded bg-[#f59e0b] text-[15px] font-extrabold text-[#111827] sm:h-10 sm:w-12 sm:text-[16px]">
//               BD
//             </div>
//             <span className="text-[15px] font-bold text-white sm:text-[16px] md:text-[17px]">
//               Justklick
//             </span>
//           </div>

//           <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
//             <button
//               type="button"
//               className="flex h-10 w-full max-w-[220px] items-center justify-center gap-2 rounded border border-white/20 px-4 text-[12px] text-[#DDD] sm:w-auto"
//             >
//               <Globe size={14} />
//               English
//             </button>

//             <button
//               type="button"
//               className="flex h-10 w-full max-w-[220px] items-center justify-center rounded border border-white/20 px-4 text-[12px] text-[#DDD] sm:w-auto"
//             >
//               🇮🇳 India
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="bg-[#131A22]">
//         <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 sm:py-9 md:px-8 lg:px-10">
//           <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 sm:gap-x-6 md:grid-cols-4 lg:grid-cols-5">
//             {bottomLinks.map((item) => (
//               <a
//                 key={item.title}
//                 href="/"
//                 className="block min-w-0 leading-4 text-[#DDD] transition hover:underline"
//               >
//                 <span className="block text-[11px] font-medium text-white sm:text-[12px]">
//                   {item.title}
//                 </span>
//                 <span className="mt-1 block text-[10px] leading-4 text-[#AAA] sm:text-[11px]">
//                   {item.subtitle}
//                 </span>
//               </a>
//             ))}
//           </div>

//           <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[10px] text-[#DDD] sm:text-[11px]">
//             <a href="/" className="hover:underline">
//               Conditions of Use & Sale
//             </a>
//             <a href="/" className="hover:underline">
//               Privacy Notice
//             </a>
//             <a href="/" className="hover:underline">
//               Interest Based Ads
//             </a>
//           </div>

//           <p className="mt-3 text-center text-[10px] text-[#AAA] sm:text-[11px]">
//             © 2025 Justklick.com, Inc. or its affiliates
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

// export default Footer;



import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Youtube,
  Twitter,
  Linkedin,
  Instagram,
  ShieldCheck,
  BadgeCheck,
  BriefcaseBusiness,
} from "lucide-react";

const marketplaceLinks = [
  { label: "Home", to: "/" },
  { label: "Cart", to: "/cart" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "Bought Products", to: "/buy-items" },
  { label: "My Profile", to: "/profile" },
];

const categoryLinks = [
  { label: "Real Estate Data", to: "/category/real-estate" },
  { label: "Hospitals & Clinics", to: "/category/hospitals" },
  { label: "Hotels & Lodges", to: "/category/hotels-lodges" },
  { label: "Overseas Services", to: "/category/overseas" },
  { label: "Education Institutes", to: "/category/education" },
];

const policyLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
  { label: "Cancellation Policy", to: "/cancellation-policy" },
  { label: "Refund Policy", to: "/refund-policy" },
  { label: "Help Center", to: "/help" },
  { label: "Contact Support", to: "/contact-support" },
];

const accountLinks = [
  { label: "Sign In", to: "/login" },
  { label: "Sign Up", to: "/register" },
  { label: "Account Details", to: "/profile" },
];

const features = [
  {
    icon: <ShieldCheck size={14} className="text-emerald-400" />,
    title: "Secure dataset purchases",
    desc: "Safe purchase flow with protected access to premium data.",
  },
  {
    icon: <BadgeCheck size={14} className="text-sky-400" />,
    title: "Verified business records",
    desc: "Preview records first and unlock complete details after purchase.",
  },
  {
    icon: <BriefcaseBusiness size={14} className="text-amber-400" />,
    title: "Business ready data",
    desc: "Useful for lead generation, research, outreach, and market targeting.",
  },
];

const socialLinks = [
  {
    icon: <Facebook size={14} />,
    href: "https://www.facebook.com",
    label: "Facebook",
  },
  {
    icon: <Youtube size={14} />,
    href: "https://www.youtube.com",
    label: "YouTube",
  },
  {
    icon: <Twitter size={14} />,
    href: "https://www.twitter.com",
    label: "Twitter",
  },
  {
    icon: <Linkedin size={14} />,
    href: "https://www.linkedin.com",
    label: "LinkedIn",
  },
  {
    icon: <Instagram size={14} />,
    href: "https://www.instagram.com",
    label: "Instagram",
  },
];

function Footer() {
  const handleFooterNavigation = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  };

  return (
    <footer className="mt-10 border-t border-white/10 bg-[#0f172a] text-slate-300">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-5 md:px-6 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 sm:grid-cols-2 xl:grid-cols-[1.2fr_0.95fr_1fr_1.05fr]">
          <div className="min-w-0">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white sm:text-[12px]">
              99Data Marketplace
            </h3>

            <p className="mt-4 max-w-[340px] text-[11px] leading-6 text-slate-400 sm:text-[12px]">
              Discover, preview, and purchase high quality business datasets for
              real estate, education, healthcare, overseas services, and more.
              Built for companies that need trusted data in one place.
            </p>

            <div className="mt-5 space-y-2.5 text-[11px] text-slate-400 sm:text-[12px]">
              <div className="flex items-center gap-2.5">
                <MapPin size={14} className="shrink-0 text-slate-500" />
                <span>India</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone size={14} className="shrink-0 text-slate-500" />
                <span>+91 9876543210</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail size={14} className="shrink-0 text-slate-500" />
                <span className="break-all">support@99data.com</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white sm:text-[12px]">
              Marketplace
            </h3>

            <ul className="mt-4 space-y-2">
              {marketplaceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={handleFooterNavigation}
                    className="block text-[11px] text-slate-400 transition hover:text-white sm:text-[12px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white sm:text-[12px]">
              Categories
            </h3>

            <ul className="mt-4 space-y-2">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={handleFooterNavigation}
                    className="block text-[11px] text-slate-400 transition hover:text-white sm:text-[12px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white sm:text-[12px]">
              Customer Policies
            </h3>

            <ul className="mt-4 space-y-2">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={handleFooterNavigation}
                    className="block text-[11px] text-slate-400 transition hover:text-white sm:text-[12px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white sm:text-[12px]">
              Account
            </h3>

            <ul className="mt-4 space-y-2">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={handleFooterNavigation}
                    className="block text-[11px] text-slate-400 transition hover:text-white sm:text-[12px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white sm:text-[12px]">
              Why Choose Us
            </h3>

            <div className="mt-4 space-y-3">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-3"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 shrink-0">{item.icon}</div>

                    <div className="min-w-0">
                      <h4 className="text-[11px] font-semibold text-white sm:text-[12px]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[10px] leading-5 text-slate-400 sm:text-[11px]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 border-b border-white/10 py-6 lg:grid-cols-2">
          <div className="min-w-0">
            <h4 className="text-[11px] font-semibold text-white sm:text-[12px]">
              Popular searches
            </h4>
            <p className="mt-3 text-[11px] leading-6 text-slate-400 sm:text-[12px]">
              real estate data, hospital database, school and college data,
              hotel leads, overseas consultancy data, business contacts, local
              service records, premium verified listings, market research data,
              customer outreach datasets
            </p>
          </div>

          <div className="min-w-0 lg:text-right">
            <h4 className="text-[11px] font-semibold text-white sm:text-[12px]">
              Registered marketplace support
            </h4>
            <p className="mt-3 text-[11px] leading-6 text-slate-400 sm:text-[12px]">
              Built for buyers who want organized, category wise data discovery
              with cart, wishlist, purchases, and profile management.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 py-4 text-center text-[10px] text-slate-500 sm:text-[11px] md:flex-row md:items-center md:justify-between md:text-left">
          <p>© 2026 99Data Marketplace. All rights reserved.</p>
          <p>Designed for secure business data buying and selling.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;