import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import NewsletterBanner from "../components/NewsletterBanner";
import DatabaseOnSaleSection from "../components/DatabaseOnSaleSection";

import {
  ChevronLeft,
  ChevronRight,
  Star,
  MessageCircle,
  ThumbsUp,
  MapPin,
  ShieldCheck,
  Heart,
  Zap,
  BadgeCheck,
  RotateCcw,
  Share2,
  X,
  FileSpreadsheet,
  ShoppingCart,
  CreditCard,
} from "lucide-react";
import { detailPageData, saleItems } from "../data/categoryDetails";
import {
  addToCart,
  removeFromCart,
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
  isInCart,
} from "../utils/cart";

function FeatureRow({ children, bold = false }) {
  return (
    <div className="border border-[#dbe8db] px-3 py-3 text-[13px] leading-6 text-slate-800 sm:px-5 sm:py-3 sm:text-[14px] sm:leading-7 md:px-6">
      <span className={bold ? "font-bold" : ""}>{children}</span>
    </div>
  );
}

function InfoPill({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-semibold sm:px-3 sm:py-1.5 sm:text-[11px] ${className}`}
    >
      {children}
    </span>
  );
}

function getCategoryRoute(category) {
  const map = {
    "Real Estate": "/category/real-estate",
    Hostels: "/category/hostels",
    Hospitals: "/category/hospitals",
    Overseas: "/category/overseas",
    "Education Institutes": "/category/education",
  };

  return map[category] || null;
}

export default function CategoryDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const normalizedSlug = decodeURIComponent(slug || "").trim();
  const data = detailPageData[normalizedSlug];

  const isFromDatabaseOnSale = location.state?.source === "database-on-sale";

  const saleData = isFromDatabaseOnSale
    ? saleItems.find((item) => item.slug === normalizedSlug)
    : null;

  const isSaleProduct = Boolean(isFromDatabaseOnSale && saleData);

  const [showPreview, setShowPreview] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [cartAdded, setCartAdded] = useState(false);
  const [showStickyActions, setShowStickyActions] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const actionsRef = useRef(null);

  const [selectedState, setSelectedState] = useState(
    localStorage.getItem("selectedState") || ""
  );

  const [selectedCities, setSelectedCities] = useState(() => {
    const saved = localStorage.getItem("selectedCities");
    return saved ? JSON.parse(saved) : [];
  });

  const isLoggedIn = () => !!localStorage.getItem("user");

  const productImages = isSaleProduct
    ? [saleData?.image].filter(Boolean)
    : [data?.heroImage, ...(Array.isArray(data?.images) ? data.images : [])].filter(
        Boolean
      );

  const hasMultipleImages = productImages.length > 1;

  const finalTitle = isSaleProduct ? saleData.title : data?.title;
  const finalImage =
    productImages[activeImageIndex] || data?.heroImage || saleData?.image;
  const finalPrice = isSaleProduct ? saleData.price : data?.price;
  const finalOldPrice = isSaleProduct ? saleData.oldPrice : null;
  const finalDiscount = isSaleProduct ? saleData.discount : null;
  const finalRating = isSaleProduct ? saleData.rating : data?.rating;

  const pdfFeatureFallback = useMemo(
    () => [
      "Number of Schools / Colleges: 58700",
      "Area Covered: Telangana",
      "Service / Business Coverage: Schools, Colleges & Educational Institutes",
      "Data Content: School / College / Institute Name, Address, City, Pin Code, State, Contact Number, Email Id, Website Details",
      "Data in Excel Link - Simple Access",
      "Data can filter by City wise / State wise or Service / Keyword or Business Type",
      "Validity - Lifetime",
      "Data 2025 Updated",
      "80% To 90% Accuracy in Data",
      "Sources of our data: Our Own Mobile App & Website",
      "How To Download Data:",
      "Select Your Data",
      "Now Click On Pay & Download Button",
      "Fill The Order Details with email & sms",
      "Now Proceed For Payment",
      "After completing your payment, you will get automatically Data Link & You can Download Data File on your Desktop | Laptop | Mobile Etc Immediately",
      "We Also Send Another Data Link In Your Email To Download The Data",
      "In Case of Any Enquiry / Issue, Full Support by Our Customer Care Department",
    ],
    []
  );

  const combinedFeatures = useMemo(() => {
    const existing = Array.isArray(data?.features) ? data.features : [];
    const cleaned = [...existing, ...pdfFeatureFallback]
      .map((item) => String(item).trim())
      .filter(Boolean);

    return Array.from(new Set(cleaned));
  }, [data?.features, pdfFeatureFallback]);

  useEffect(() => {
    setShowPreview(false);
    setIsPurchased(false);
    setWishlisted(normalizedSlug ? isInWishlist(normalizedSlug) : false);
    setCartAdded(normalizedSlug ? isInCart(normalizedSlug) : false);
    setShowStickyActions(false);
    setActiveImageIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [normalizedSlug]);

  useEffect(() => {
    const handleCartUpdate = () => {
      if (normalizedSlug) {
        setCartAdded(isInCart(normalizedSlug));
      }
    };

    const handleWishlistUpdate = () => {
      if (normalizedSlug) {
        setWishlisted(isInWishlist(normalizedSlug));
      }
    };

    const syncLocation = () => {
      setSelectedState(localStorage.getItem("selectedState") || "");
      const savedCities = localStorage.getItem("selectedCities");
      setSelectedCities(savedCities ? JSON.parse(savedCities) : []);
    };

    window.addEventListener("cartUpdated", handleCartUpdate);
    window.addEventListener("wishlistUpdated", handleWishlistUpdate);
    window.addEventListener("locationUpdated", syncLocation);
    window.addEventListener("storage", syncLocation);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
      window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
      window.removeEventListener("locationUpdated", syncLocation);
      window.removeEventListener("storage", syncLocation);
    };
  }, [normalizedSlug]);

  useEffect(() => {
    const checkStickyActions = () => {
      const isMobile = window.innerWidth < 640;

      if (!isMobile) {
        setShowStickyActions(false);
        return;
      }

      if (!actionsRef.current) return;

      const rect = actionsRef.current.getBoundingClientRect();
      const isAboveOriginalButtons = rect.top > window.innerHeight;
      const hasReachedOrCrossedOriginalButtons = rect.top <= window.innerHeight;

      if (isAboveOriginalButtons) {
        setShowStickyActions(true);
      } else if (hasReachedOrCrossedOriginalButtons) {
        setShowStickyActions(false);
      }
    };

    checkStickyActions();

    window.addEventListener("scroll", checkStickyActions, { passive: true });
    window.addEventListener("resize", checkStickyActions);

    return () => {
      window.removeEventListener("scroll", checkStickyActions);
      window.removeEventListener("resize", checkStickyActions);
    };
  }, []);

  useEffect(() => {
    if (!showPreview) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowPreview(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showPreview]);

  if (!data) {
    return (
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Data not found
        </h2>
        <button
          onClick={() => navigate("/")}
          className="mt-5 rounded-2xl bg-red-600 px-5 py-3 text-sm font-semibold text-white sm:px-6"
        >
          Back to Home
        </button>
      </section>
    );
  }

  const categoryRoute = getCategoryRoute(data.category);

  const openDatabaseOnSalePage = () => {
    navigate("/", {
      state: { scrollToDatabaseOnSale: true },
    });
  };

  const productData = {
    slug: normalizedSlug,
    title: finalTitle,
    heroImage: finalImage,
    price: Number(finalPrice),
    oldPrice: finalOldPrice ? Number(finalOldPrice) : null,
    discount: finalDiscount || "",
    location: selectedState || "Not selected",
    selectedCities,
    category: data.category || "",
    quantity: 1,
  };

  const handleOpenPreview = () => {
    setShowPreview(true);
  };

  const goToRegister = (actionName) => {
    navigate("/login", {
      state: {
        from: location.pathname,
        action: actionName,
        product: productData,
      },
    });
  };

  const handleAddToCart = () => {
    if (!isLoggedIn()) {
      goToRegister("addToCart");
      return;
    }

    if (cartAdded) {
      removeFromCart(productData.slug);
      setCartAdded(false);
    } else {
      addToCart(productData);
      setCartAdded(true);
    }

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleBuyNow = () => {
    if (!isLoggedIn()) {
      goToRegister("buyNow");
      return;
    }

    if (!isInCart(productData.slug)) {
      addToCart(productData);
    }

    setCartAdded(true);
    setIsPurchased(true);
    setShowPreview(false);

    navigate("/payment", {
      state: {
        title: productData.title,
        price: productData.price,
        image: productData.heroImage,
        itemKey: productData.slug,
        fromCart: false,
        selectedState: productData.location,
        selectedCities: productData.selectedCities,
      },
    });
  };

  const handleWishlist = () => {
    if (!isLoggedIn()) {
      goToRegister("wishlist");
      return;
    }

    if (wishlisted) {
      removeFromWishlist(productData.slug);
      setWishlisted(false);
    } else {
      addToWishlist(productData);
      setWishlisted(true);
    }

    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  const handleShare = async () => {
    const shareData = {
      title: finalTitle,
      text: `Check this product: ${finalTitle}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Product link copied to clipboard");
      }
    } catch (error) {
      console.error("Share failed:", error);
    }
  };

  const previewRows =
    data.previewData ||
    data.sampleData ||
    data.previewRows ||
    data.demoData ||
    [];

  const fullRows =
    data.fullData ||
    data.tableData ||
    data.allData ||
    data.databaseData ||
    previewRows;

  const visibleRows = isPurchased ? fullRows : previewRows.slice(0, 3);

  return (
    <>
      <section className="bg-white pb-28 sm:pb-28 lg:pb-16">
        <div className="mx-auto max-w-[1280px] px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-[12px] font-medium text-slate-500 sm:mb-5 sm:text-[14px]">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="transition hover:text-red-600"
            >
              Home
            </button>

            <ChevronRight size={14} className="text-slate-400" />

            {isFromDatabaseOnSale ? (
              <>
                <button
                  type="button"
                  onClick={openDatabaseOnSalePage}
                  className="transition hover:text-red-600"
                >
                  Database On Sale
                </button>
                <ChevronRight size={14} className="text-slate-400" />
                <span className="font-semibold text-[#0f1535]">{finalTitle}</span>
              </>
            ) : (
              <>
                {categoryRoute ? (
                  <Link to={categoryRoute} className="transition hover:text-red-600">
                    {data.category}
                  </Link>
                ) : (
                  <span>{data.category}</span>
                )}

                <ChevronRight size={14} className="text-slate-400" />
                <span className="font-semibold text-[#0f1535]">{finalTitle}</span>
              </>
            )}
          </div>

          <div className="mb-5 rounded-2xl border border-slate-200 px-3 py-3 sm:rounded-full sm:px-4 sm:py-3">
            <div className="flex flex-wrap items-center gap-2">
              <InfoPill className="bg-red-50 text-red-600">
                <MapPin size={12} className="mr-1.5" />
                {selectedState || "Location Not Selected"}
              </InfoPill>

              <InfoPill className="bg-slate-100 text-slate-700">
                {selectedState
                  ? selectedCities.length > 0
                    ? `${selectedCities.length} Cities Selected`
                    : "All Cities Selected"
                  : "Select State First"}
              </InfoPill>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-[minmax(240px,320px)_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[minmax(260px,340px)_minmax(0,1fr)]">
            <div className="mx-auto w-full max-w-[340px] lg:mx-0 lg:max-w-none">
              <div className="relative overflow-hidden rounded-[18px] bg-slate-300 sm:rounded-[20px]">
                <img
                  src={finalImage}
                  alt={finalTitle}
                  className="h-[210px] w-full object-cover sm:h-[260px] md:h-[300px] lg:h-[340px]"
                />

                {hasMultipleImages && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) =>
                          prev === 0 ? productImages.length - 1 : prev - 1
                        )
                      }
                      className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slate-600 shadow-sm sm:left-4 sm:h-9 sm:w-9"
                    >
                      <ChevronLeft size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) =>
                          prev === productImages.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slate-600 shadow-sm sm:right-4 sm:h-9 sm:w-9"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div>
              <h1 className="text-[20px] font-extrabold leading-snug text-black sm:text-[24px] md:text-[28px] lg:text-[30px]">
                {finalTitle}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-slate-700 sm:mt-4 sm:text-[13px]">
                <div className="flex items-center gap-1 text-orange-500">
                  <Star size={15} fill="currentColor" />
                  <Star size={15} fill="currentColor" />
                  <Star size={15} fill="currentColor" />
                  <Star size={15} fill="currentColor" />
                  <Star size={15} className="text-slate-300" />
                </div>

                <span className="text-[14px] font-bold text-slate-900 sm:text-[15px]">
                  {finalRating || "4.0"}
                </span>

                <span className="inline-flex items-center font-medium">
                  <MessageCircle size={14} className="mr-1 text-green-600" />
                  {data.reviews || "120 Reviews"}
                </span>

                <span className="inline-flex items-center font-medium">
                  <ThumbsUp size={14} className="mr-1 text-green-600" />
                  {data.likes || "95 Likes"}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-[13px] leading-6 text-slate-700 sm:text-[14px]">
                  {data.description ||
                    `This package contains verified ${
                      data.category?.toLowerCase() || "business"
                    } contact and business data based on your selected state and city flow.`}
                </p>

                <p className="text-[13px] leading-6 text-slate-700 sm:text-[14px]">
                  {data.subDescription ||
                    "You get updated records, location based business data, quick access, and easy filtering options."}
                </p>
              </div>

              <div className="mt-4 border-b border-dashed border-slate-300 pb-5 sm:pb-6">
                <div className="flex items-center justify-between gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={handleOpenPreview}
                    className="min-w-0 shrink transition hover:scale-[1.02]"
                  >
                    <InfoPill className="whitespace-nowrap bg-[#efeafe] text-green-600">
                      <Zap size={13} className="mr-1.5" />
                      {data.badge1 || "Preview Data"}
                    </InfoPill>
                  </button>

                  <InfoPill className="shrink-0 whitespace-nowrap bg-emerald-100 text-emerald-700">
                    <ShieldCheck size={12} className="mr-1.5" />
                    {data.badge3 || "In Stock"}
                  </InfoPill>
                </div>

                <div className="mt-3 flex items-center gap-2 text-[13px] font-medium text-slate-600 sm:text-[14px]">
                  <MapPin size={16} className="shrink-0 text-red-500" />
                  <span>
                    {selectedCities.length > 0
                      ? `${selectedCities.join(", ")}${
                          selectedState ? `, ${selectedState}` : ""
                        }`
                      : selectedState || "Location Not Selected"}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
                    <span className="text-[26px] font-black text-[#0f1535] sm:text-[30px]">
                      ₹ {finalPrice}
                    </span>

                    {finalOldPrice ? (
                      <span className="text-[16px] font-semibold text-slate-500 line-through sm:text-[18px]">
                        ₹ {finalOldPrice}
                      </span>
                    ) : null}

                    {finalDiscount ? (
                      <span className="rounded-full bg-orange-400 px-3 py-1 text-[11px] font-bold text-white sm:text-[12px]">
                        {finalDiscount}
                      </span>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-[12px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:px-5 sm:text-[13px]"
                  >
                    <Share2 size={15} />
                    Share
                  </button>
                </div>

                <div className="mt-5">
                  <div
                    ref={actionsRef}
                    className="grid grid-cols-[1fr_1fr_46px] items-center gap-3 sm:grid-cols-[160px_160px_46px] md:grid-cols-[170px_170px_48px]"
                  >
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className={`inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-2xl border px-4 text-[12px] font-semibold transition active:scale-[0.98] sm:h-[46px] sm:text-[13px] ${
                        cartAdded
                          ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                          : "border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50"
                      }`}
                    >
                      <ShoppingCart size={16} />
                      {cartAdded ? "Remove" : "Cart"}
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 text-[12px] font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-[0.98] sm:h-[46px] sm:text-[13px]"
                    >
                      <CreditCard size={16} />
                      Buy Now
                    </button>

                    <button
                      type="button"
                      onClick={handleWishlist}
                      aria-label="Add to wishlist"
                      className={`inline-flex h-[44px] w-[46px] items-center justify-center rounded-2xl border transition active:scale-[0.98] sm:h-[46px] sm:w-[46px] ${
                        wishlisted
                          ? "border-red-200 bg-red-50 text-red-500 hover:bg-red-100"
                          : "border-slate-300 bg-white text-slate-500 hover:border-slate-400 hover:bg-slate-50 hover:text-red-500"
                      }`}
                    >
                      <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <h2 className="mb-4 text-[17px] font-extrabold text-slate-900 sm:mb-5 sm:text-[18px]">
              Data Features Are:
            </h2>

            <div className="overflow-hidden rounded-2xl bg-white">
              {combinedFeatures.map((item, index) => {
                const lower = item.toLowerCase();

                const isBold =
                  lower.includes("updated") ||
                  lower.includes("select your data") ||
                  lower.includes("pay & download") ||
                  lower.includes("fill the order") ||
                  lower.includes("proceed for payment") ||
                  lower.includes("another data link") ||
                  lower.includes("number of schools") ||
                  lower.includes("area covered") ||
                  lower.includes("service / business coverage") ||
                  lower.includes("data content") ||
                  lower.includes("validity") ||
                  lower.includes("accuracy") ||
                  lower.includes("sources of our data");

                return (
                  <FeatureRow key={`${item}-${index}`} bold={isBold}>
                    • {item}
                  </FeatureRow>
                );
              })}
            </div>
          </div>

          <div className="mb-12 mt-12 sm:mb-16 sm:mt-16">
            <div className="rounded-[24px] bg-[#ecfdf5] p-4 sm:rounded-[28px] sm:p-6">
              <div className="overflow-hidden rounded-[20px] sm:rounded-[22px]">
                <div className="overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  <div className="flex min-w-max rounded-[20px] border border-[#bbf7d0] sm:rounded-[22px]">
                    <div className="flex min-h-[160px] w-[270px] shrink-0 items-start gap-3 bg-[#f0fdf4] px-4 py-5 sm:w-[290px] sm:gap-4 sm:px-6 sm:py-7 lg:w-[300px] lg:border-r border-[#bbf7d0]">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f1535] text-white sm:h-14 sm:w-14">
                        <Zap size={20} />
                      </div>
                      <div className="pt-1">
                        <h3 className="text-[15px] font-bold text-[#0f1535] sm:text-[16px]">
                          Quick Delivery
                        </h3>
                        <p className="mt-2 text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-7">
                          Fast access to service data and quick response after purchase.
                        </p>
                      </div>
                    </div>

                    <div className="flex min-h-[160px] w-[270px] shrink-0 items-start gap-3 bg-[#f0fdf4] px-4 py-5 sm:w-[290px] sm:gap-4 sm:px-6 sm:py-7 lg:w-[300px] lg:border-r border-[#bbf7d0]">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f1535] text-white sm:h-14 sm:w-14">
                        <ShieldCheck size={20} />
                      </div>
                      <div className="pt-1">
                        <h3 className="text-[15px] font-bold text-[#0f1535] sm:text-[16px]">
                          Secure Payment
                        </h3>
                        <p className="mt-2 text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-7">
                          Safe payment process with reliable delivery support.
                        </p>
                      </div>
                    </div>

                    <div className="flex min-h-[160px] w-[270px] shrink-0 items-start gap-3 bg-[#f0fdf4] px-4 py-5 sm:w-[290px] sm:gap-4 sm:px-6 sm:py-7 lg:w-[300px] lg:border-r border-[#bbf7d0]">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f1535] text-white sm:h-14 sm:w-14">
                        <BadgeCheck size={20} />
                      </div>
                      <div className="pt-1">
                        <h3 className="text-[15px] font-bold text-[#0f1535] sm:text-[16px]">
                          Best Quality
                        </h3>
                        <p className="mt-2 text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-7">
                          Updated listings with better coverage and verified data quality.
                        </p>
                      </div>
                    </div>

                    <div className="flex min-h-[160px] w-[270px] shrink-0 items-start gap-3 bg-[#f0fdf4] px-4 py-5 sm:w-[290px] sm:gap-4 sm:px-6 sm:py-7 lg:w-[300px]">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f1535] text-white sm:h-14 sm:w-14">
                        <RotateCcw size={20} />
                      </div>
                      <div className="pt-1">
                        <h3 className="text-[15px] font-bold text-[#0f1535] sm:text-[16px]">
                          Return Guarantee
                        </h3>
                        <p className="mt-2 text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-7">
                          Support team helps for issues related to access and usage.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showPreview && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/55 px-4 py-6 backdrop-blur-[2px] sm:px-6">
          <div className="relative max-h-[90vh] w-full max-w-[920px] overflow-hidden rounded-[24px] bg-white shadow-[0_20px_80px_rgba(15,23,42,0.25)]">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-5 sm:px-6 sm:py-6">
              <div>
                <h3 className="text-[22px] font-bold leading-tight text-[#1e293b] sm:text-[28px]">
                  {finalTitle} Preview
                </h3>
                <p className="mt-2 text-[14px] text-slate-500 sm:text-[16px]">
                  {isPurchased
                    ? "Full data is available now."
                    : "Only 3 rows are visible in preview. Buy to unlock full data."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[calc(90vh-110px)] overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
              <div className="mb-4 flex items-center gap-2 text-[15px] font-semibold text-[#0f766e]">
                <FileSpreadsheet size={18} />
                <span>Excel Sheet Preview</span>
              </div>

              {visibleRows.length > 0 ? (
                <div className="overflow-hidden rounded-[16px] border border-slate-200">
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                      <thead className="bg-slate-100">
                        <tr className="border-b border-slate-200">
                          {Object.keys(visibleRows[0]).map((key) => (
                            <th
                              key={key}
                              className="whitespace-nowrap px-4 py-4 text-left text-[13px] font-bold capitalize text-slate-700"
                            >
                              {key.replace(/_/g, " ")}
                            </th>
                          ))}
                        </tr>
                      </thead>

                      <tbody>
                        {visibleRows.map((row, index) => (
                          <tr
                            key={row.id || index}
                            className={`border-b border-slate-200 ${
                              index % 2 === 0 ? "bg-white" : "bg-slate-50"
                            }`}
                          >
                            {Object.keys(visibleRows[0]).map((key) => (
                              <td
                                key={key}
                                className="whitespace-nowrap px-4 py-4 text-[13px] text-slate-700"
                              >
                                {row[key]}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="rounded-[16px] border border-slate-200 bg-slate-50 px-4 py-6 text-[14px] text-slate-500">
                  No preview data available in your data file.
                </div>
              )}

              {!isPurchased && visibleRows.length > 0 && (
                <div className="mt-5 rounded-[16px] border border-[#f3d46b] bg-[#fffbea] px-4 py-4 sm:px-5">
                  <p className="text-[14px] font-medium text-[#b45309]">
                    Preview limit reached. Buy this category to see all rows and unlock the full dataset.
                  </p>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#37b24d] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-95"
                  >
                    <ShoppingCart size={17} />
                    Buy to Unlock Full Data
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showStickyActions && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-3 shadow-[0_-6px_20px_rgba(15,23,42,0.08)] backdrop-blur sm:hidden">
          <div className="mx-auto grid max-w-[1280px] grid-cols-[88px_1fr_1fr] gap-2.5">
            <div className="flex h-[46px] items-center justify-center rounded-2xl bg-slate-100 px-2 text-center">
              <div className="leading-tight">
                <div className="text-[13px] font-black text-[#0f1535]">
                  ₹ {finalPrice}
                </div>
                {finalDiscount ? (
                  <div className="text-[9px] font-semibold text-orange-500">
                    {finalDiscount}
                  </div>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className={`inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-2xl border text-[12px] font-semibold transition ${
                cartAdded
                  ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                  : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              <ShoppingCart size={16} />
              {cartAdded ? "Remove" : "Cart"}
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-3 text-[12px] font-semibold text-white shadow-sm transition hover:bg-red-700"
            >
              <CreditCard size={16} />
              Buy Now
            </button>
          </div>
        </div>
      )}

      <DatabaseOnSaleSection />

      <section className="mt-8 w-full bg-white px-1 py-4 sm:mt-10 sm:px-1">
        <NewsletterBanner />
      </section>
    </>
  );
}



// import { useEffect, useMemo, useRef, useState } from "react";
// import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
// import NewsletterBanner from "../components/NewsletterBanner";
// import DatabaseOnSaleSection from "../components/DatabaseOnSaleSection";

// import {
//   ChevronLeft,
//   ChevronRight,
//   Star,
//   MessageCircle,
//   ThumbsUp,
//   MapPin,
//   ShieldCheck,
//   Heart,
//   Zap,
//   BadgeCheck,
//   RotateCcw,
//   Share2,
//   X,
//   FileSpreadsheet,
//   ShoppingCart,
//   CreditCard,
// } from "lucide-react";
// import { saleItems } from "../data/categoryDetails";
// import { getDatasetBySlug } from "../api/datasetsApi";
// import {
//   addToCart,
//   removeFromCart,
//   addToWishlist,
//   removeFromWishlist,
//   isInWishlist,
//   isInCart,
// } from "../utils/cart";

// function FeatureRow({ children, bold = false }) {
//   return (
//     <div className="border border-[#dbe8db] px-3 py-3 text-[13px] leading-6 text-slate-800 sm:px-5 sm:py-3 sm:text-[14px] sm:leading-7 md:px-6">
//       <span className={bold ? "font-bold" : ""}>{children}</span>
//     </div>
//   );
// }

// function InfoPill({ children, className = "" }) {
//   return (
//     <span
//       className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-semibold sm:px-3 sm:py-1.5 sm:text-[11px] ${className}`}
//     >
//       {children}
//     </span>
//   );
// }

// function getCategoryRoute(category) {
//   const map = {
//     "Real Estate": "/category/real-estate",
//     Hostels: "/category/hostels",
//     Hospitals: "/category/hospitals",
//     Overseas: "/category/overseas",
//     "Education Institutes": "/category/education",
//   };

//   return map[category] || null;
// }

// export default function CategoryDetailPage() {
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const normalizedSlug = decodeURIComponent(slug || "").trim();

//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showPreview, setShowPreview] = useState(false);
//   const [isPurchased, setIsPurchased] = useState(false);
//   const [wishlisted, setWishlisted] = useState(false);
//   const [cartAdded, setCartAdded] = useState(false);
//   const [showStickyActions, setShowStickyActions] = useState(false);
//   const [activeImageIndex, setActiveImageIndex] = useState(0);

//   const actionsRef = useRef(null);

//   const isFromDatabaseOnSale = location.state?.source === "database-on-sale";

//   const saleData = isFromDatabaseOnSale
//     ? saleItems.find((item) => item.slug === normalizedSlug)
//     : null;

//   const isSaleProduct = Boolean(isFromDatabaseOnSale && saleData);

//   const [selectedState, setSelectedState] = useState(
//     localStorage.getItem("selectedState") || ""
//   );

//   const [selectedCities, setSelectedCities] = useState(() => {
//     const saved = localStorage.getItem("selectedCities");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const isLoggedIn = () => !!localStorage.getItem("user");

//   useEffect(() => {
//     let mounted = true;

//     async function loadDataset() {
//       try {
//         setLoading(true);
//         const result = await getDatasetBySlug(normalizedSlug);
//         if (mounted) {
//           setData(result);
//         }
//       } catch (error) {
//         console.error("Failed to load dataset:", error);
//         if (mounted) {
//           setData(null);
//         }
//       } finally {
//         if (mounted) {
//           setLoading(false);
//         }
//       }
//     }

//     loadDataset();

//     return () => {
//       mounted = false;
//     };
//   }, [normalizedSlug]);

//   const productImages = isSaleProduct
//     ? [saleData?.image].filter(Boolean)
//     : [data?.heroImage, ...(Array.isArray(data?.images) ? data.images : [])].filter(
//         Boolean
//       );

//   const hasMultipleImages = productImages.length > 1;

//   const finalTitle = isSaleProduct ? saleData?.title : data?.title;
//   const finalImage =
//     productImages[activeImageIndex] || data?.heroImage || saleData?.image;
//   const finalPrice = isSaleProduct ? saleData?.price : data?.price;
//   const finalOldPrice = isSaleProduct ? saleData?.oldPrice : null;
//   const finalDiscount = isSaleProduct ? saleData?.discount : null;
//   const finalRating = isSaleProduct ? saleData?.rating : data?.rating;

//   const pdfFeatureFallback = useMemo(
//     () => [
//       "Number of Schools / Colleges: 58700",
//       "Area Covered: Telangana",
//       "Service / Business Coverage: Schools, Colleges & Educational Institutes",
//       "Data Content: School / College / Institute Name, Address, City, Pin Code, State, Contact Number, Email Id, Website Details",
//       "Data in Excel Link - Simple Access",
//       "Data can filter by City wise / State wise or Service / Keyword or Business Type",
//       "Validity - Lifetime",
//       "Data 2025 Updated",
//       "80% To 90% Accuracy in Data",
//       "Sources of our data: Our Own Mobile App & Website",
//       "How To Download Data:",
//       "Select Your Data",
//       "Now Click On Pay & Download Button",
//       "Fill The Order Details with email & sms",
//       "Now Proceed For Payment",
//       "After completing your payment, you will get automatically Data Link & You can Download Data File on your Desktop | Laptop | Mobile Etc Immediately",
//       "We Also Send Another Data Link In Your Email To Download The Data",
//       "In Case of Any Enquiry / Issue, Full Support by Our Customer Care Department",
//     ],
//     []
//   );

//   const combinedFeatures = useMemo(() => {
//     const existing = Array.isArray(data?.features) ? data.features : [];
//     const cleaned = [...existing, ...pdfFeatureFallback]
//       .map((item) => String(item).trim())
//       .filter(Boolean);

//     return Array.from(new Set(cleaned));
//   }, [data?.features, pdfFeatureFallback]);

//   useEffect(() => {
//     setShowPreview(false);
//     setIsPurchased(false);
//     setWishlisted(normalizedSlug ? isInWishlist(normalizedSlug) : false);
//     setCartAdded(normalizedSlug ? isInCart(normalizedSlug) : false);
//     setShowStickyActions(false);
//     setActiveImageIndex(0);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [normalizedSlug]);

//   useEffect(() => {
//     const handleCartUpdate = () => {
//       if (normalizedSlug) {
//         setCartAdded(isInCart(normalizedSlug));
//       }
//     };

//     const handleWishlistUpdate = () => {
//       if (normalizedSlug) {
//         setWishlisted(isInWishlist(normalizedSlug));
//       }
//     };

//     const syncLocation = () => {
//       setSelectedState(localStorage.getItem("selectedState") || "");
//       const savedCities = localStorage.getItem("selectedCities");
//       setSelectedCities(savedCities ? JSON.parse(savedCities) : []);
//     };

//     window.addEventListener("cartUpdated", handleCartUpdate);
//     window.addEventListener("wishlistUpdated", handleWishlistUpdate);
//     window.addEventListener("locationUpdated", syncLocation);
//     window.addEventListener("storage", syncLocation);

//     return () => {
//       window.removeEventListener("cartUpdated", handleCartUpdate);
//       window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
//       window.removeEventListener("locationUpdated", syncLocation);
//       window.removeEventListener("storage", syncLocation);
//     };
//   }, [normalizedSlug]);

//   useEffect(() => {
//     const checkStickyActions = () => {
//       const isMobile = window.innerWidth < 640;

//       if (!isMobile) {
//         setShowStickyActions(false);
//         return;
//       }

//       if (!actionsRef.current) return;

//       const rect = actionsRef.current.getBoundingClientRect();
//       const isAboveOriginalButtons = rect.top > window.innerHeight;
//       const hasReachedOrCrossedOriginalButtons = rect.top <= window.innerHeight;

//       if (isAboveOriginalButtons) {
//         setShowStickyActions(true);
//       } else if (hasReachedOrCrossedOriginalButtons) {
//         setShowStickyActions(false);
//       }
//     };

//     checkStickyActions();

//     window.addEventListener("scroll", checkStickyActions, { passive: true });
//     window.addEventListener("resize", checkStickyActions);

//     return () => {
//       window.removeEventListener("scroll", checkStickyActions);
//       window.removeEventListener("resize", checkStickyActions);
//     };
//   }, []);

//   useEffect(() => {
//     if (!showPreview) return;

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") {
//         setShowPreview(false);
//       }
//     };

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [showPreview]);

//   if (loading) {
//     return (
//       <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
//         <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
//           Loading dataset...
//         </h2>
//       </section>
//     );
//   }

//   if (!data && !isSaleProduct) {
//     return (
//       <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
//         <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
//           Data not found
//         </h2>
//         <button
//           onClick={() => navigate("/")}
//           className="mt-5 rounded-2xl bg-red-600 px-5 py-3 text-sm font-semibold text-white sm:px-6"
//         >
//           Back to Home
//         </button>
//       </section>
//     );
//   }

//   const categoryRoute = getCategoryRoute(data?.category);

//   const openDatabaseOnSalePage = () => {
//     navigate("/", {
//       state: { scrollToDatabaseOnSale: true },
//     });
//   };

//   const productData = {
//     slug: normalizedSlug,
//     title: finalTitle,
//     heroImage: finalImage,
//     price: Number(finalPrice),
//     oldPrice: finalOldPrice ? Number(finalOldPrice) : null,
//     discount: finalDiscount || "",
//     location: selectedState || "Not selected",
//     selectedCities,
//     category: data?.category || "",
//     quantity: 1,
//   };

//   const handleOpenPreview = () => {
//     setShowPreview(true);
//   };

//   const goToRegister = (actionName) => {
//     navigate("/login", {
//       state: {
//         from: location.pathname,
//         action: actionName,
//         product: productData,
//       },
//     });
//   };

//   const handleAddToCart = () => {
//     if (!isLoggedIn()) {
//       goToRegister("addToCart");
//       return;
//     }

//     if (cartAdded) {
//       removeFromCart(productData.slug);
//       setCartAdded(false);
//     } else {
//       addToCart(productData);
//       setCartAdded(true);
//     }

//     window.dispatchEvent(new Event("cartUpdated"));
//   };

//   const handleBuyNow = () => {
//     if (!isLoggedIn()) {
//       goToRegister("buyNow");
//       return;
//     }

//     if (!isInCart(productData.slug)) {
//       addToCart(productData);
//     }

//     setCartAdded(true);
//     setIsPurchased(true);
//     setShowPreview(false);

//     navigate("/payment", {
//       state: {
//         title: productData.title,
//         price: productData.price,
//         image: productData.heroImage,
//         itemKey: productData.slug,
//         fromCart: false,
//         selectedState: productData.location,
//         selectedCities: productData.selectedCities,
//       },
//     });
//   };

//   const handleWishlist = () => {
//     if (!isLoggedIn()) {
//       goToRegister("wishlist");
//       return;
//     }

//     if (wishlisted) {
//       removeFromWishlist(productData.slug);
//       setWishlisted(false);
//     } else {
//       addToWishlist(productData);
//       setWishlisted(true);
//     }

//     window.dispatchEvent(new Event("wishlistUpdated"));
//   };

//   const handleShare = async () => {
//     const shareData = {
//       title: finalTitle,
//       text: `Check this product: ${finalTitle}`,
//       url: window.location.href,
//     };

//     try {
//       if (navigator.share) {
//         await navigator.share(shareData);
//       } else {
//         await navigator.clipboard.writeText(window.location.href);
//         alert("Product link copied to clipboard");
//       }
//     } catch (error) {
//       console.error("Share failed:", error);
//     }
//   };

//   const previewRows =
//     data?.previewData ||
//     data?.sampleData ||
//     data?.previewRows ||
//     data?.demoData ||
//     [];

//   const fullRows =
//     data?.fullData ||
//     data?.tableData ||
//     data?.allData ||
//     data?.databaseData ||
//     previewRows;

//   const visibleRows = isPurchased ? fullRows : previewRows.slice(0, 3);

//   return (
//     <>
//       <section className="bg-white pb-28 sm:pb-28 lg:pb-16">
//         <div className="mx-auto max-w-[1280px] px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
//           <div className="mb-4 flex flex-wrap items-center gap-2 text-[12px] font-medium text-slate-500 sm:mb-5 sm:text-[14px]">
//             <button
//               type="button"
//               onClick={() => navigate("/")}
//               className="transition hover:text-red-600"
//             >
//               Home
//             </button>

//             <ChevronRight size={14} className="text-slate-400" />

//             {isFromDatabaseOnSale ? (
//               <>
//                 <button
//                   type="button"
//                   onClick={openDatabaseOnSalePage}
//                   className="transition hover:text-red-600"
//                 >
//                   Database On Sale
//                 </button>
//                 <ChevronRight size={14} className="text-slate-400" />
//                 <span className="font-semibold text-[#0f1535]">{finalTitle}</span>
//               </>
//             ) : (
//               <>
//                 {categoryRoute ? (
//                   <Link to={categoryRoute} className="transition hover:text-red-600">
//                     {data?.category}
//                   </Link>
//                 ) : (
//                   <span>{data?.category}</span>
//                 )}

//                 <ChevronRight size={14} className="text-slate-400" />
//                 <span className="font-semibold text-[#0f1535]">{finalTitle}</span>
//               </>
//             )}
//           </div>

//           <div className="mb-5 rounded-2xl border border-slate-200 px-3 py-3 sm:rounded-full sm:px-4 sm:py-3">
//             <div className="flex flex-wrap items-center gap-2">
//               <InfoPill className="bg-red-50 text-red-600">
//                 <MapPin size={12} className="mr-1.5" />
//                 {selectedState || "Location Not Selected"}
//               </InfoPill>

//               <InfoPill className="bg-slate-100 text-slate-700">
//                 {selectedState
//                   ? selectedCities.length > 0
//                     ? `${selectedCities.length} Cities Selected`
//                     : "All Cities Selected"
//                   : "Select State First"}
//               </InfoPill>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-[minmax(240px,320px)_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[minmax(260px,340px)_minmax(0,1fr)]">
//             <div className="mx-auto w-full max-w-[340px] lg:mx-0 lg:max-w-none">
//               <div className="relative overflow-hidden rounded-[18px] bg-slate-300 sm:rounded-[20px]">
//                 <img
//                   src={finalImage}
//                   alt={finalTitle}
//                   className="h-[210px] w-full object-cover sm:h-[260px] md:h-[300px] lg:h-[340px]"
//                 />

//                 {hasMultipleImages && (
//                   <>
//                     <button
//                       type="button"
//                       onClick={() =>
//                         setActiveImageIndex((prev) =>
//                           prev === 0 ? productImages.length - 1 : prev - 1
//                         )
//                       }
//                       className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slate-600 shadow-sm sm:left-4 sm:h-9 sm:w-9"
//                     >
//                       <ChevronLeft size={16} />
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() =>
//                         setActiveImageIndex((prev) =>
//                           prev === productImages.length - 1 ? 0 : prev + 1
//                         )
//                       }
//                       className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slate-600 shadow-sm sm:right-4 sm:h-9 sm:w-9"
//                     >
//                       <ChevronRight size={16} />
//                     </button>
//                   </>
//                 )}
//               </div>
//             </div>

//             <div>
//               <h1 className="text-[20px] font-extrabold leading-snug text-black sm:text-[24px] md:text-[28px] lg:text-[30px]">
//                 {finalTitle}
//               </h1>

//               <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-slate-700 sm:mt-4 sm:text-[13px]">
//                 <div className="flex items-center gap-1 text-orange-500">
//                   <Star size={15} fill="currentColor" />
//                   <Star size={15} fill="currentColor" />
//                   <Star size={15} fill="currentColor" />
//                   <Star size={15} fill="currentColor" />
//                   <Star size={15} className="text-slate-300" />
//                 </div>

//                 <span className="text-[14px] font-bold text-slate-900 sm:text-[15px]">
//                   {finalRating || "4.0"}
//                 </span>

//                 <span className="inline-flex items-center font-medium">
//                   <MessageCircle size={14} className="mr-1 text-green-600" />
//                   {data?.reviews || "120 Reviews"}
//                 </span>

//                 <span className="inline-flex items-center font-medium">
//                   <ThumbsUp size={14} className="mr-1 text-green-600" />
//                   {data?.likes || "95 Likes"}
//                 </span>
//               </div>

//               <div className="mt-4 space-y-2">
//                 <p className="text-[13px] leading-6 text-slate-700 sm:text-[14px]">
//                   {data?.description ||
//                     `This package contains verified ${
//                       data?.category?.toLowerCase() || "business"
//                     } contact and business data based on your selected state and city flow.`}
//                 </p>

//                 <p className="text-[13px] leading-6 text-slate-700 sm:text-[14px]">
//                   {data?.subDescription ||
//                     "You get updated records, location based business data, quick access, and easy filtering options."}
//                 </p>
//               </div>

//               <div className="mt-4 border-b border-dashed border-slate-300 pb-5 sm:pb-6">
//                 <div className="flex items-center justify-between gap-2 sm:gap-3">
//                   <button
//                     type="button"
//                     onClick={handleOpenPreview}
//                     className="min-w-0 shrink transition hover:scale-[1.02]"
//                   >
//                     <InfoPill className="whitespace-nowrap bg-[#efeafe] text-green-600">
//                       <Zap size={13} className="mr-1.5" />
//                       {data?.badge1 || "Preview Data"}
//                     </InfoPill>
//                   </button>

//                   <InfoPill className="shrink-0 whitespace-nowrap bg-emerald-100 text-emerald-700">
//                     <ShieldCheck size={12} className="mr-1.5" />
//                     {data?.badge3 || "In Stock"}
//                   </InfoPill>
//                 </div>

//                 <div className="mt-3 flex items-center gap-2 text-[13px] font-medium text-slate-600 sm:text-[14px]">
//                   <MapPin size={16} className="shrink-0 text-red-500" />
//                   <span>
//                     {selectedCities.length > 0
//                       ? `${selectedCities.join(", ")}${
//                           selectedState ? `, ${selectedState}` : ""
//                         }`
//                       : selectedState || "Location Not Selected"}
//                   </span>
//                 </div>
//               </div>

//               <div className="mt-4 space-y-4">
//                 <div className="flex items-center justify-between gap-4">
//                   <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
//                     <span className="text-[26px] font-black text-[#0f1535] sm:text-[30px]">
//                       ₹ {finalPrice}
//                     </span>

//                     {finalOldPrice ? (
//                       <span className="text-[16px] font-semibold text-slate-500 line-through sm:text-[18px]">
//                         ₹ {finalOldPrice}
//                       </span>
//                     ) : null}

//                     {finalDiscount ? (
//                       <span className="rounded-full bg-orange-400 px-3 py-1 text-[11px] font-bold text-white sm:text-[12px]">
//                         {finalDiscount}
//                       </span>
//                     ) : null}
//                   </div>

//                   <button
//                     type="button"
//                     onClick={handleShare}
//                     className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-[12px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:px-5 sm:text-[13px]"
//                   >
//                     <Share2 size={15} />
//                     Share
//                   </button>
//                 </div>

//                 <div className="mt-5">
//                   <div
//                     ref={actionsRef}
//                     className="grid grid-cols-[1fr_1fr_46px] items-center gap-3 sm:grid-cols-[160px_160px_46px] md:grid-cols-[170px_170px_48px]"
//                   >
//                     <button
//                       type="button"
//                       onClick={handleAddToCart}
//                       className={`inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-2xl border px-4 text-[12px] font-semibold transition active:scale-[0.98] sm:h-[46px] sm:text-[13px] ${
//                         cartAdded
//                           ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
//                           : "border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50"
//                       }`}
//                     >
//                       <ShoppingCart size={16} />
//                       {cartAdded ? "Remove" : "Cart"}
//                     </button>

//                     <button
//                       type="button"
//                       onClick={handleBuyNow}
//                       className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 text-[12px] font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-[0.98] sm:h-[46px] sm:text-[13px]"
//                     >
//                       <CreditCard size={16} />
//                       Buy Now
//                     </button>

//                     <button
//                       type="button"
//                       onClick={handleWishlist}
//                       aria-label="Add to wishlist"
//                       className={`inline-flex h-[44px] w-[46px] items-center justify-center rounded-2xl border transition active:scale-[0.98] sm:h-[46px] sm:w-[46px] ${
//                         wishlisted
//                           ? "border-red-200 bg-red-50 text-red-500 hover:bg-red-100"
//                           : "border-slate-300 bg-white text-slate-500 hover:border-slate-400 hover:bg-slate-50 hover:text-red-500"
//                       }`}
//                     >
//                       <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="mt-10 sm:mt-12">
//             <h2 className="mb-4 text-[17px] font-extrabold text-slate-900 sm:mb-5 sm:text-[18px]">
//               Data Features Are:
//             </h2>

//             <div className="overflow-hidden rounded-2xl bg-white">
//               {combinedFeatures.map((item, index) => {
//                 const lower = item.toLowerCase();

//                 const isBold =
//                   lower.includes("updated") ||
//                   lower.includes("select your data") ||
//                   lower.includes("pay & download") ||
//                   lower.includes("fill the order") ||
//                   lower.includes("proceed for payment") ||
//                   lower.includes("another data link") ||
//                   lower.includes("number of schools") ||
//                   lower.includes("area covered") ||
//                   lower.includes("service / business coverage") ||
//                   lower.includes("data content") ||
//                   lower.includes("validity") ||
//                   lower.includes("accuracy") ||
//                   lower.includes("sources of our data");

//                 return (
//                   <FeatureRow key={`${item}-${index}`} bold={isBold}>
//                     • {item}
//                   </FeatureRow>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="mb-12 mt-12 sm:mb-16 sm:mt-16">
//             <div className="rounded-[24px] bg-[#ecfdf5] p-4 sm:rounded-[28px] sm:p-6">
//               <div className="overflow-hidden rounded-[20px] sm:rounded-[22px]">
//                 <div className="overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//                   <div className="flex min-w-max rounded-[20px] border border-[#bbf7d0] sm:rounded-[22px]">
//                     <div className="flex min-h-[160px] w-[270px] shrink-0 items-start gap-3 bg-[#f0fdf4] px-4 py-5 sm:w-[290px] sm:gap-4 sm:px-6 sm:py-7 lg:w-[300px] lg:border-r border-[#bbf7d0]">
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f1535] text-white sm:h-14 sm:w-14">
//                         <Zap size={20} />
//                       </div>
//                       <div className="pt-1">
//                         <h3 className="text-[15px] font-bold text-[#0f1535] sm:text-[16px]">
//                           Quick Delivery
//                         </h3>
//                         <p className="mt-2 text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-7">
//                           Fast access to service data and quick response after purchase.
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex min-h-[160px] w-[270px] shrink-0 items-start gap-3 bg-[#f0fdf4] px-4 py-5 sm:w-[290px] sm:gap-4 sm:px-6 sm:py-7 lg:w-[300px] lg:border-r border-[#bbf7d0]">
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f1535] text-white sm:h-14 sm:w-14">
//                         <ShieldCheck size={20} />
//                       </div>
//                       <div className="pt-1">
//                         <h3 className="text-[15px] font-bold text-[#0f1535] sm:text-[16px]">
//                           Secure Payment
//                         </h3>
//                         <p className="mt-2 text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-7">
//                           Safe payment process with reliable delivery support.
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex min-h-[160px] w-[270px] shrink-0 items-start gap-3 bg-[#f0fdf4] px-4 py-5 sm:w-[290px] sm:gap-4 sm:px-6 sm:py-7 lg:w-[300px] lg:border-r border-[#bbf7d0]">
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f1535] text-white sm:h-14 sm:w-14">
//                         <BadgeCheck size={20} />
//                       </div>
//                       <div className="pt-1">
//                         <h3 className="text-[15px] font-bold text-[#0f1535] sm:text-[16px]">
//                           Best Quality
//                         </h3>
//                         <p className="mt-2 text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-7">
//                           Updated listings with better coverage and verified data quality.
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex min-h-[160px] w-[270px] shrink-0 items-start gap-3 bg-[#f0fdf4] px-4 py-5 sm:w-[290px] sm:gap-4 sm:px-6 sm:py-7 lg:w-[300px]">
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f1535] text-white sm:h-14 sm:w-14">
//                         <RotateCcw size={20} />
//                       </div>
//                       <div className="pt-1">
//                         <h3 className="text-[15px] font-bold text-[#0f1535] sm:text-[16px]">
//                           Return Guarantee
//                         </h3>
//                         <p className="mt-2 text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-7">
//                           Support team helps for issues related to access and usage.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {showPreview && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/55 px-4 py-6 backdrop-blur-[2px] sm:px-6">
//           <div className="relative max-h-[90vh] w-full max-w-[920px] overflow-hidden rounded-[24px] bg-white shadow-[0_20px_80px_rgba(15,23,42,0.25)]">
//             <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-5 sm:px-6 sm:py-6">
//               <div>
//                 <h3 className="text-[22px] font-bold leading-tight text-[#1e293b] sm:text-[28px]">
//                   {finalTitle} Preview
//                 </h3>
//                 <p className="mt-2 text-[14px] text-slate-500 sm:text-[16px]">
//                   {isPurchased
//                     ? "Full data is available now."
//                     : "Only 3 rows are visible in preview. Buy to unlock full data."}
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowPreview(false)}
//                 className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="max-h-[calc(90vh-110px)] overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
//               <div className="mb-4 flex items-center gap-2 text-[15px] font-semibold text-[#0f766e]">
//                 <FileSpreadsheet size={18} />
//                 <span>Excel Sheet Preview</span>
//               </div>

//               {visibleRows.length > 0 ? (
//                 <div className="overflow-hidden rounded-[16px] border border-slate-200">
//                   <div className="overflow-x-auto">
//                     <table className="min-w-full bg-white">
//                       <thead className="bg-slate-100">
//                         <tr className="border-b border-slate-200">
//                           {Object.keys(visibleRows[0]).map((key) => (
//                             <th
//                               key={key}
//                               className="whitespace-nowrap px-4 py-4 text-left text-[13px] font-bold capitalize text-slate-700"
//                             >
//                               {key.replace(/_/g, " ")}
//                             </th>
//                           ))}
//                         </tr>
//                       </thead>

//                       <tbody>
//                         {visibleRows.map((row, index) => (
//                           <tr
//                             key={row.id || index}
//                             className={`border-b border-slate-200 ${
//                               index % 2 === 0 ? "bg-white" : "bg-slate-50"
//                             }`}
//                           >
//                             {Object.keys(visibleRows[0]).map((key) => (
//                               <td
//                                 key={key}
//                                 className="whitespace-nowrap px-4 py-4 text-[13px] text-slate-700"
//                               >
//                                 {row[key]}
//                               </td>
//                             ))}
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="rounded-[16px] border border-slate-200 bg-slate-50 px-4 py-6 text-[14px] text-slate-500">
//                   No preview data available in your data file.
//                 </div>
//               )}

//               {!isPurchased && visibleRows.length > 0 && (
//                 <div className="mt-5 rounded-[16px] border border-[#f3d46b] bg-[#fffbea] px-4 py-4 sm:px-5">
//                   <p className="text-[14px] font-medium text-[#b45309]">
//                     Preview limit reached. Buy this category to see all rows and unlock the full dataset.
//                   </p>

//                   <button
//                     type="button"
//                     onClick={handleBuyNow}
//                     className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#37b24d] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-95"
//                   >
//                     <ShoppingCart size={17} />
//                     Buy to Unlock Full Data
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {showStickyActions && (
//         <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-3 shadow-[0_-6px_20px_rgba(15,23,42,0.08)] backdrop-blur sm:hidden">
//           <div className="mx-auto grid max-w-[1280px] grid-cols-[88px_1fr_1fr] gap-2.5">
//             <div className="flex h-[46px] items-center justify-center rounded-2xl bg-slate-100 px-2 text-center">
//               <div className="leading-tight">
//                 <div className="text-[13px] font-black text-[#0f1535]">
//                   ₹ {finalPrice}
//                 </div>
//                 {finalDiscount ? (
//                   <div className="text-[9px] font-semibold text-orange-500">
//                     {finalDiscount}
//                   </div>
//                 ) : null}
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={handleAddToCart}
//               className={`inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-2xl border text-[12px] font-semibold transition ${
//                 cartAdded
//                   ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
//                   : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
//               }`}
//             >
//               <ShoppingCart size={16} />
//               {cartAdded ? "Remove" : "Cart"}
//             </button>

//             <button
//               type="button"
//               onClick={handleBuyNow}
//               className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-3 text-[12px] font-semibold text-white shadow-sm transition hover:bg-red-700"
//             >
//               <CreditCard size={16} />
//               Buy Now
//             </button>
//           </div>
//         </div>
//       )}

//       <DatabaseOnSaleSection />

//       <section className="mt-8 w-full bg-white px-1 py-4 sm:mt-10 sm:px-1">
//         <NewsletterBanner />
//       </section>
//     </>
//   );
// }