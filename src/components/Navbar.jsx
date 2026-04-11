import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { getCartCount, getWishlistCount } from "../utils/cart";
import {
  Search,
  ShoppingCart,
  User,
  MapPin,
  Heart,
  ChevronDown,
  X,
  MessageCircleMore,
  Menu,
  PackageCheck,
  Home,
  HeartPulse,
  Bed,
  GraduationCap,
  Globe2,
  ChevronUp,
  Database,
  BadgeHelp,
  PhoneCall,
} from "lucide-react";

const stateCityMap = {
  "Andhra Pradesh": [
    "Vijayawada",
    "Guntur",
    "Visakhapatnam",
    "Nellore",
    "Tirupati",
    "Kurnool",
  ],
  Telangana: [
    "Hyderabad",
    "Warangal",
    "Karimnagar",
    "Khammam",
    "Nizamabad",
    "Mahabubnagar",
  ],
};

const categoryRouteMap = {
  "Real Estate": "/category/real-estate",
  Hospitals: "/category/hospitals",
  Hostels: "/category/hostels",
  "Education Institutes": "/category/education",
  Overseas: "/category/overseas",
};

const categoryLabelMap = {
  "Real Estate": "Real Estate",
  Hospitals: "Hospitals",
  Hostels: "Hostels",
  "Education Institutes": "Education",
  Overseas: "Overseas",
};

const categoryIconMap = {
  "Real Estate": Home,
  Hospitals: HeartPulse,
  Hostels: Bed,
  "Education Institutes": GraduationCap,
  Overseas: Globe2,
};

const categoryMenuConfig = {
  "Real Estate": [
    {
      label: "Builders",
      slug: "builders",
      filters: [
        "Premium Builders in Hyderabad",
        "Residential Builders in Vijayawada",
        "Commercial Builders in Visakhapatnam",
        "Apartment Builders in Guntur",
      ],
    },
    {
      label: "Property Dealers",
      slug: "property-dealers",
      filters: [
        "Trusted Dealers in Hyderabad",
        "Residential Dealers in Vijayawada",
        "Commercial Dealers in Visakhapatnam",
        "Verified Dealers in Guntur",
      ],
    },
    {
      label: "Apartment Developers",
      slug: "apartment-developers",
      filters: [
        "Premium Apartments in Hyderabad",
        "Gated Community Developers",
        "Luxury Apartment Projects",
        "Affordable Apartment Developers",
      ],
    },
    {
      label: "Plot Sellers",
      slug: "plot-sellers",
      filters: [
        "Open Plots in Hyderabad",
        "Residential Plots in Vijayawada",
        "Affordable Plots in Guntur",
        "Verified Plot Sellers",
      ],
    },
    {
      label: "Luxury Villas",
      slug: "luxury-villas",
      filters: [
        "Luxury Villas in Hyderabad",
        "Premium Villas in Vijayawada",
        "Gated Villas in Visakhapatnam",
        "Ready to Move Villas",
      ],
    },
  ],
  Hospitals: [
    {
      label: "Hospitals",
      slug: "hospitals",
      filters: [
        "Multi Speciality Hospitals",
        "24/7 Hospitals",
        "Emergency Hospitals",
        "Top Rated Private Hospitals",
      ],
    },
    {
      label: "Doctors",
      slug: "doctors",
      filters: [
        "Specialist Doctors",
        "General Physicians",
        "Verified Doctors",
        "Top Rated Doctors",
      ],
    },
    {
      label: "Diagnostic Centers",
      slug: "diagnostic-centers",
      filters: [
        "Labs",
        "Scans",
        "Blood Tests",
        "Verified Diagnostic Centers",
      ],
    },
    {
      label: "Emergency Care",
      slug: "emergency-care",
      filters: [
        "24/7 Emergency Care",
        "Critical Care",
        "Ambulance Services",
        "Verified Emergency Centers",
      ],
    },
  ],
  Hostels: [
    {
      label: "Boys Hostels",
      slug: "boys-hostels",
      filters: ["Near College", "Affordable", "AC Rooms", "Verified"],
    },
    {
      label: "Girls Hostels",
      slug: "girls-hostels",
      filters: ["Safe", "Near College", "AC Rooms", "Verified"],
    },
    {
      label: "Student Hostels",
      slug: "student-hostels",
      filters: ["Students", "Shared Rooms", "Affordable", "Popular"],
    },
    {
      label: "PG Rooms",
      slug: "pg-rooms",
      filters: ["PG", "Private Rooms", "AC Rooms", "Verified"],
    },
  ],
  "Education Institutes": [
    {
      label: "Schools",
      slug: "schools",
      filters: ["CBSE", "ICSE", "Private", "Government"],
    },
    {
      label: "Colleges",
      slug: "colleges",
      filters: ["Engineering", "Degree", "Autonomous", "Top Placement"],
    },
    {
      label: "Coaching Centers",
      slug: "coaching-centers",
      filters: ["NEET", "JEE", "EAMCET", "Competitive Exams"],
    },
    {
      label: "Skill Training Institutes",
      slug: "skill-training-institutes",
      filters: [
        "Software Training",
        "Job Training",
        "Short Term",
        "Certification",
      ],
    },
  ],
  Overseas: [
    {
      label: "Study Abroad",
      slug: "study-abroad",
      filters: ["Admissions", "Visa Help", "Popular", "Verified"],
    },
    {
      label: "Visa Services",
      slug: "visa-services",
      filters: ["Student Visa", "Tourist Visa", "Work Visa", "Verified"],
    },
    {
      label: "Immigration Consultants",
      slug: "immigration-consultants",
      filters: ["Canada PR", "Migration", "Verified", "Top Rated"],
    },
    {
      label: "Overseas Jobs",
      slug: "overseas-jobs",
      filters: ["Jobs", "Work Permit", "Popular", "Verified"],
    },
  ],
};

const beforeLoginQuickLinks = [
  {
    label: "About Data",
    route: "/about-data",
    icon: BadgeHelp,
  },
  {
    label: "Get Sample Data",
    route: "/get-sample-data",
    icon: Database,
  },
  {
    label: "Sales",
    route: "/sales",
    icon: PhoneCall,
  },
];

function getBoughtCount() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user?.email) return 0;

    const bought = JSON.parse(
      localStorage.getItem(`bought_${user.email}`) || "[]"
    );

    return Array.isArray(bought) ? bought.length : 0;
  } catch {
    return 0;
  }
}

function normalizeCompare(value) {
  return String(value || "").trim().toLowerCase();
}

function buildSelectedLocations(state, cities) {
  if (!state) return [];
  if (!cities || cities.length === 0) return [state];
  return [state, ...cities];
}

function getSavedLocationData() {
  const savedState = localStorage.getItem("selectedState") || "";
  const savedCitiesRaw = localStorage.getItem("selectedCities");
  const savedLocationsRaw = localStorage.getItem("selectedLocations");

  let savedCities = [];
  let savedLocations = [];

  try {
    savedCities = savedCitiesRaw ? JSON.parse(savedCitiesRaw) : [];
  } catch {
    savedCities = [];
  }

  try {
    savedLocations = savedLocationsRaw ? JSON.parse(savedLocationsRaw) : [];
  } catch {
    savedLocations = [];
  }

  if (!savedLocations.length && savedState) {
    savedLocations = buildSelectedLocations(savedState, savedCities);
  }

  return {
    selectedState: savedState,
    selectedCities: Array.isArray(savedCities) ? savedCities : [],
    selectedLocations: Array.isArray(savedLocations) ? savedLocations : [],
  };
}

function dispatchLocationChange() {
  const payload = getSavedLocationData();

  window.dispatchEvent(new Event("locationUpdated"));
  window.dispatchEvent(new Event("locationFilterChanged"));
  window.dispatchEvent(
    new CustomEvent("appLocationChanged", {
      detail: payload,
    })
  );
}

function buildDesktopMenuData() {
  return Object.entries(categoryMenuConfig).map(([category, sections]) => ({
    category,
    route: categoryRouteMap[category],
    sections,
  }));
}

function buildMobileMenuData() {
  return Object.entries(categoryMenuConfig).map(([category, sections]) => ({
    category,
    route: categoryRouteMap[category],
    sections,
  }));
}

function buildFilterLink(route, subSlug, filterLabel) {
  const params = new URLSearchParams();
  params.set("sub", subSlug);
  if (filterLabel) {
    params.append("tag", filterLabel);
  }
  return `${route}?${params.toString()}`;
}

export default function Navbar() {
  const navigate = useNavigate();
  const pageLocation = useLocation();

  const locationRef = useRef(null);
  const mobileLocationSheetRef = useRef(null);
  const mobileSearchInputRef = useRef(null);
  const menuRef = useRef(null);
  const desktopCategoryAreaRef = useRef(null);

  const [search, setSearch] = useState("");
  const [wishlistCount, setWishlistCount] = useState(getWishlistCount());
  const [cartCount, setCartCount] = useState(getCartCount());
  const [boughtCount, setBoughtCount] = useState(getBoughtCount());
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMenuSections, setOpenMenuSections] = useState({});
  const [openSubMenuSections, setOpenSubMenuSections] = useState({});
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const savedLocation = getSavedLocationData();

  const [selectedState, setSelectedState] = useState(
    savedLocation.selectedState
  );
  const [selectedCities, setSelectedCities] = useState(
    savedLocation.selectedCities
  );

  const [tempState, setTempState] = useState(savedLocation.selectedState);
  const [tempCities, setTempCities] = useState(savedLocation.selectedCities);

  const desktopMenuData = useMemo(() => buildDesktopMenuData(), []);
  const mobileMenuData = useMemo(() => buildMobileMenuData(), []);

  const topCategories = [
    "Real Estate",
    "Hospitals",
    "Hostels",
    "Education Institutes",
    "Overseas",
  ];

  const activeDesktopMenu = desktopMenuData.find(
    (item) => item.category === hoveredCategory
  );

  useEffect(() => {
    const updateCounts = () => {
      setCartCount(getCartCount());
      setWishlistCount(getWishlistCount());
      setBoughtCount(getBoughtCount());
    };

    const syncLocation = () => {
      const locationData = getSavedLocationData();
      setSelectedState(locationData.selectedState);
      setSelectedCities(locationData.selectedCities);
      setTempState(locationData.selectedState);
      setTempCities(locationData.selectedCities);
    };

    const syncUser = () => {
      const savedUser = localStorage.getItem("user");
      setUser(savedUser ? JSON.parse(savedUser) : null);
      setBoughtCount(getBoughtCount());

      if (!savedUser) {
        setIsMenuOpen(false);
        setIsLocationOpen(false);
        setHoveredCategory(null);
      }
    };

    const handleAppLocationChanged = (event) => {
      const detail = event.detail || {};
      const nextState = detail.selectedState || "";
      const nextCities = Array.isArray(detail.selectedCities)
        ? detail.selectedCities
        : [];

      setSelectedState(nextState);
      setSelectedCities(nextCities);
      setTempState(nextState);
      setTempCities(nextCities);
    };

    updateCounts();
    syncLocation();
    syncUser();

    window.addEventListener("cartUpdated", updateCounts);
    window.addEventListener("wishlistUpdated", updateCounts);
    window.addEventListener("locationUpdated", syncLocation);
    window.addEventListener("locationFilterChanged", syncLocation);
    window.addEventListener("appLocationChanged", handleAppLocationChanged);
    window.addEventListener("authChanged", syncUser);
    window.addEventListener("storage", syncLocation);
    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener("cartUpdated", updateCounts);
      window.removeEventListener("wishlistUpdated", updateCounts);
      window.removeEventListener("locationUpdated", syncLocation);
      window.removeEventListener("locationFilterChanged", syncLocation);
      window.removeEventListener(
        "appLocationChanged",
        handleAppLocationChanged
      );
      window.removeEventListener("authChanged", syncUser);
      window.removeEventListener("storage", syncLocation);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedInsideDesktopLocation =
        locationRef.current && locationRef.current.contains(event.target);

      const clickedInsideMobileLocation =
        mobileLocationSheetRef.current &&
        mobileLocationSheetRef.current.contains(event.target);

      const clickedInsideMenu =
        menuRef.current && menuRef.current.contains(event.target);

      if (!clickedInsideDesktopLocation && !clickedInsideMobileLocation) {
        setIsLocationOpen(false);
      }

      if (!clickedInsideMenu) {
        setIsMenuOpen(false);
      }

      if (
        desktopCategoryAreaRef.current &&
        !desktopCategoryAreaRef.current.contains(event.target)
      ) {
        setHoveredCategory(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isMobileSearchOpen && mobileSearchInputRef.current) {
      mobileSearchInputRef.current.focus();
    }
  }, [isMobileSearchOpen]);

  const availableCities = tempState ? stateCityMap[tempState] || [] : [];

  const handleSearch = (e) => {
    e.preventDefault();

    const rawQuery = search.trim().toLowerCase();
    if (!rawQuery) return;

    const normalizedQuery = rawQuery.replace(/\s+/g, "").replace(/-/g, "");

    const categoryMatch = Object.entries(categoryRouteMap).find(
      ([categoryName]) => {
        const normalizedCategory = categoryName
          .toLowerCase()
          .replace(/\s+/g, "")
          .replace(/-/g, "");

        return normalizedCategory === normalizedQuery;
      }
    );

    if (categoryMatch) {
      navigate(categoryMatch[1]);
      setSearch("");
      setIsMobileSearchOpen(false);
      setIsMenuOpen(false);
      return;
    }

    const allCategoryItems = Object.values(categoryMenuConfig).flatMap(
      (sections) =>
        sections.map((section) => ({
          title: section.label,
          slug: section.slug,
        }))
    );

    const itemMatch = allCategoryItems.find((item) => {
      return (
        item.title?.toLowerCase().includes(rawQuery) ||
        item.slug?.toLowerCase().includes(rawQuery)
      );
    });

    if (itemMatch) {
      const parentEntry = Object.entries(categoryMenuConfig).find(
        ([, sections]) =>
          sections.some((section) => section.slug === itemMatch.slug)
      );

      if (parentEntry) {
        const parentRoute = categoryRouteMap[parentEntry[0]];
        navigate(`${parentRoute}?sub=${encodeURIComponent(itemMatch.slug)}`);
        setSearch("");
        setIsMobileSearchOpen(false);
        setIsMenuOpen(false);
        return;
      }
    }

    navigate(`/location-data?search=${encodeURIComponent(rawQuery)}`);
    setSearch("");
    setIsMobileSearchOpen(false);
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    localStorage.removeItem("wishlist");

    setUser(null);
    window.dispatchEvent(new Event("authChanged"));

    setIsMenuOpen(false);
    setIsLocationOpen(false);
    setHoveredCategory(null);

    navigate("/");
  };

  const handleEnquiryClick = () => {
    setIsMenuOpen(false);
    navigate("/enquiry");
  };

  const handleStateSelect = (state) => {
    if (normalizeCompare(tempState) !== normalizeCompare(state)) {
      setTempState(state);
      setTempCities([]);
    }
  };

  const handleCityToggle = (city) => {
    setTempCities((prev) =>
      prev.includes(city)
        ? prev.filter((item) => item !== city)
        : [...prev, city]
    );
  };

  const handleApplyLocation = () => {
    if (!tempState) return;

    const cleanedCities = Array.from(new Set(tempCities.filter(Boolean)));
    const unifiedLocations = buildSelectedLocations(tempState, cleanedCities);

    localStorage.setItem("selectedState", tempState);
    localStorage.setItem("selectedCities", JSON.stringify(cleanedCities));
    localStorage.setItem("selectedLocations", JSON.stringify(unifiedLocations));

    setSelectedState(tempState);
    setSelectedCities(cleanedCities);
    setTempState(tempState);
    setTempCities(cleanedCities);

    dispatchLocationChange();
    setIsLocationOpen(false);
  };

  const handleClearLocation = () => {
    localStorage.setItem("selectedState", "");
    localStorage.setItem("selectedCities", JSON.stringify([]));
    localStorage.setItem("selectedLocations", JSON.stringify([]));

    setSelectedState("");
    setSelectedCities([]);
    setTempState("");
    setTempCities([]);

    dispatchLocationChange();
    setIsLocationOpen(false);
  };

  const toggleMenuSection = (category) => {
    setOpenMenuSections((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const toggleSubMenuSection = (key) => {
    setOpenSubMenuSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const locationLabel = useMemo(() => {
    if (!selectedState) return "Location";

    if (selectedCities.length === 0) {
      return `${selectedState} | All Cities`;
    }

    if (selectedCities.length === 1) {
      return `${selectedState} | ${selectedCities[0]}`;
    }

    return `${selectedState} | ${selectedCities.length} Cities`;
  }, [selectedState, selectedCities]);

  const isCategoryActive = (category) => {
    const route = categoryRouteMap[category];
    return (
      pageLocation.pathname === route ||
      pageLocation.pathname.startsWith(`${route}/`)
    );
  };

  const renderLocationContent = () => (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[16px] font-bold text-[#0f1535] sm:text-[17px] md:text-[18px]">
            Select Location
          </h3>
          <p className="mt-1 text-[11px] text-slate-500 sm:text-[12px] md:text-[13px]">
            Choose one state and multiple cities.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsLocationOpen(false)}
          className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
        >
          <X size={16} />
        </button>
      </div>

      <div className="mt-5">
        <p className="mb-3 text-[12px] font-semibold text-slate-800 sm:text-[13px]">
          Select State
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          {Object.keys(stateCityMap).map((state) => (
            <button
              key={state}
              type="button"
              onClick={() => handleStateSelect(state)}
              className={`rounded-2xl px-3 py-2 text-[11px] font-semibold transition sm:px-4 sm:py-2.5 sm:text-[12px] md:text-[13px] ${
                tempState === state
                  ? "bg-[#0f1535] text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </div>

      {tempState && (
        <div className="mt-5">
          <p className="mb-3 text-[12px] font-semibold text-slate-800 sm:text-[13px]">
            Select Cities
          </p>

          <div className="flex flex-wrap gap-2">
            {availableCities.map((city) => {
              const active = tempCities.includes(city);

              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleCityToggle(city)}
                  className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold transition sm:px-4 sm:py-2 sm:text-[11px] md:text-[12px] ${
                    active
                      ? "border-[#0f1535] bg-[#0f1535] text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-5 rounded-2xl bg-slate-50 p-4">
        <p className="text-[11px] text-slate-700 sm:text-[12px] md:text-[13px]">
          <span className="font-bold text-slate-900">State:</span>{" "}
          {tempState || "Not selected"}
        </p>

        <p className="mt-1 text-[11px] text-slate-700 sm:text-[12px] md:text-[13px]">
          <span className="font-bold text-slate-900">Cities:</span>{" "}
          {tempState
            ? tempCities.length > 0
              ? tempCities.join(", ")
              : "All cities in selected state"
            : "Select state first"}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleClearLocation}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-[12px] md:text-[13px]"
        >
          Clear
        </button>

        <button
          type="button"
          onClick={handleApplyLocation}
          disabled={!tempState}
          className={`rounded-xl px-5 py-2.5 text-[11px] font-bold text-white transition sm:text-[12px] md:text-[13px] ${
            tempState
              ? "bg-red-600 hover:bg-red-700"
              : "cursor-not-allowed bg-slate-300"
          }`}
        >
          Apply Location
        </button>
      </div>
    </>
  );

  const ActionBadge = ({ count }) =>
    count > 0 ? (
      <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#ff7a45] px-1 text-[10px] font-semibold text-white">
        {count}
      </span>
    ) : null;

  return (
    <>
      <header className="sticky top-0 z-[130] w-full bg-[#0f1535] text-white shadow-lg">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-4 md:px-5 lg:px-5">
          <div className="flex items-center justify-between gap-2 py-3 md:gap-3">
            <Link
              to="/"
              className="flex min-w-0 items-center gap-2.5 sm:gap-3 md:gap-4"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 text-sm font-black sm:h-10 sm:w-10 sm:text-base md:ml-1 lg:h-11 lg:w-11 lg:text-lg">
                JK
              </div>

              <div className="min-w-0">
                <h1 className="truncate text-[12px] font-black leading-none sm:text-[13px] md:text-[14px] lg:text-[17px]">
                  Justklick
                </h1>
                <p className="truncate text-[8px] text-gray-300 sm:text-[9px] md:text-[10px] lg:text-[11px]">
                  Business Data Platform
                </p>
              </div>
            </Link>

            <form
              onSubmit={handleSearch}
              className="hidden md:ml-4 md:flex md:w-full md:max-w-[260px] lg:ml-6 lg:max-w-[380px] xl:ml-8 xl:max-w-[460px]"
            >
              <div className="flex w-full items-center rounded-2xl bg-white px-3 shadow-sm">
                <Search size={18} className="shrink-0 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search datasets, categories..."
                  className="w-full bg-transparent px-2 py-3 text-sm text-black outline-none"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </form>

            <div className="ml-auto flex items-center gap-2 sm:gap-2.5 md:gap-3 lg:gap-2">
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b2452] text-white md:hidden"
              >
                <Search size={17} />
              </button>

              {user ? (
                <>
                  <div className="relative" ref={locationRef}>
                    <button
                      type="button"
                      onClick={() => setIsLocationOpen((prev) => !prev)}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b2452] text-white lg:hidden"
                      title={locationLabel}
                    >
                      <MapPin size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsLocationOpen((prev) => !prev)}
                      className="hidden h-10 max-w-[230px] items-center gap-2 rounded-xl bg-[#1b2452] px-3 text-[11px] font-medium text-white lg:flex xl:max-w-[260px] xl:text-[12px]"
                    >
                      <MapPin size={16} className="shrink-0" />
                      <span className="truncate text-left">{locationLabel}</span>
                      <ChevronDown size={15} className="shrink-0" />
                    </button>

                    {isLocationOpen && (
                      <div className="absolute right-0 top-full z-[150] mt-3 hidden w-[min(92vw,390px)] rounded-[24px] bg-white p-5 text-black shadow-2xl lg:block">
                        {renderLocationContent()}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleEnquiryClick}
                    className="hidden h-10 items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#0f1535] transition hover:bg-slate-100 xl:flex"
                  >
                    <MessageCircleMore size={17} />
                    Enquiry
                  </button>

                  <Link
                    to="/wishlist"
                    className="relative hidden h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#1f2937] lg:flex"
                  >
                    <Heart size={17} strokeWidth={2} />
                    <ActionBadge count={wishlistCount} />
                  </Link>

                  <Link
                    to="/cart"
                    className="relative hidden h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#1f2937] lg:flex"
                  >
                    <ShoppingCart size={17} strokeWidth={2} />
                    <ActionBadge count={cartCount} />
                  </Link>

                  <Link
                    to="/buy-items"
                    className="relative hidden h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#1f2937] lg:flex"
                  >
                    <PackageCheck size={17} strokeWidth={2} />
                    <ActionBadge count={boughtCount} />
                  </Link>

                  <Link
                    to="/profile"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d1d5db] text-[#374151] sm:h-10 sm:w-10"
                  >
                    <User size={17} strokeWidth={2} />
                  </Link>

                  <div className="relative" ref={menuRef}>
                    <button
                      type="button"
                      onClick={() => setIsMenuOpen((prev) => !prev)}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b2452] text-white lg:hidden"
                    >
                      {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>

                    {isMenuOpen && (
                      <div className="fixed right-3 top-[72px] z-[180] max-h-[calc(100vh-88px)] w-[min(92vw,340px)] overflow-hidden rounded-[22px] border border-slate-200 bg-white text-slate-900 shadow-[0_20px_60px_rgba(15,21,53,0.22)]">
                        <div className="bg-gradient-to-r from-[#0f1535] to-[#1d2a63] px-4 py-4 text-white">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/75">
                            Menu
                          </p>
                          <h3 className="mt-1 text-[17px] font-bold">
                            Browse Categories
                          </h3>
                          <p className="mt-1 text-[12px] text-white/75">
                            Categories and quick actions
                          </p>
                        </div>

                        <div className="max-h-[calc(100vh-172px)] overflow-y-auto p-3">
                          <div className="grid grid-cols-2 gap-2">
                            <Link
                              to="/cart"
                              onClick={() => setIsMenuOpen(false)}
                              className="relative rounded-2xl bg-blue-50 px-3 py-3 text-center"
                            >
                              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
                                <ShoppingCart size={18} />
                              </div>
                              <p className="mt-2 text-[12px] font-semibold text-slate-800">
                                Cart
                              </p>
                              {cartCount > 0 && (
                                <span className="absolute right-2 top-2 rounded-full bg-[#ff7a45] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  {cartCount}
                                </span>
                              )}
                            </Link>

                            <Link
                              to="/wishlist"
                              onClick={() => setIsMenuOpen(false)}
                              className="relative rounded-2xl bg-rose-50 px-3 py-3 text-center"
                            >
                              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-rose-600">
                                <Heart size={18} />
                              </div>
                              <p className="mt-2 text-[12px] font-semibold text-slate-800">
                                Wishlist
                              </p>
                              {wishlistCount > 0 && (
                                <span className="absolute right-2 top-2 rounded-full bg-[#ff7a45] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  {wishlistCount}
                                </span>
                              )}
                            </Link>

                            <Link
                              to="/buy-items"
                              onClick={() => setIsMenuOpen(false)}
                              className="relative rounded-2xl bg-emerald-50 px-3 py-3 text-center"
                            >
                              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-600">
                                <PackageCheck size={18} />
                              </div>
                              <p className="mt-2 text-[12px] font-semibold text-slate-800">
                                Bought
                              </p>
                              {boughtCount > 0 && (
                                <span className="absolute right-2 top-2 rounded-full bg-[#ff7a45] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  {boughtCount}
                                </span>
                              )}
                            </Link>

                            <button
                              type="button"
                              onClick={handleEnquiryClick}
                              className="rounded-2xl bg-violet-50 px-3 py-3 text-center"
                            >
                              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600">
                                <MessageCircleMore size={18} />
                              </div>
                              <p className="mt-2 text-[12px] font-semibold text-slate-800">
                                Enquiry
                              </p>
                            </button>
                          </div>

                          <div className="mt-4 space-y-2">
                            {mobileMenuData.map((menu) => {
                              const Icon = categoryIconMap[menu.category];
                              const isOpen = openMenuSections[menu.category];

                              return (
                                <div
                                  key={menu.category}
                                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                                >
                                  <button
                                    type="button"
                                    onClick={() =>
                                      toggleMenuSection(menu.category)
                                    }
                                    className="flex w-full items-center justify-between px-3 py-3 text-left"
                                  >
                                    <span className="flex items-center gap-3">
                                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0f1535]">
                                        <Icon size={18} />
                                      </span>
                                      <span>
                                        <p className="text-[14px] font-semibold text-slate-900">
                                          {categoryLabelMap[menu.category]}
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                          {menu.sections.length} sections
                                        </p>
                                      </span>
                                    </span>

                                    {isOpen ? (
                                      <ChevronUp
                                        size={18}
                                        className="text-slate-500"
                                      />
                                    ) : (
                                      <ChevronDown
                                        size={18}
                                        className="text-slate-500"
                                      />
                                    )}
                                  </button>

                                  {isOpen && (
                                    <div className="border-t border-slate-200 bg-white px-3 py-3">
                                      <Link
                                        to={menu.route}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="mb-3 block rounded-xl bg-[#0f1535] px-3 py-2.5 text-[13px] font-semibold text-white"
                                      >
                                        {categoryLabelMap[menu.category]}
                                      </Link>

                                      <div className="space-y-2">
                                        {menu.sections.map((section) => {
                                          const sectionKey = `${menu.category}_${section.slug}`;
                                          const isSubOpen =
                                            openSubMenuSections[sectionKey];

                                          return (
                                            <div
                                              key={section.slug}
                                              className="overflow-hidden rounded-xl border border-slate-200"
                                            >
                                              <div className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-2.5">
                                                <Link
                                                  to={`${menu.route}?sub=${encodeURIComponent(
                                                    section.slug
                                                  )}`}
                                                  onClick={() =>
                                                    setIsMenuOpen(false)
                                                  }
                                                  className="text-[13px] font-semibold text-slate-800"
                                                >
                                                  {section.label}
                                                </Link>

                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    toggleSubMenuSection(
                                                      sectionKey
                                                    )
                                                  }
                                                  className="rounded-lg p-1 text-slate-500"
                                                >
                                                  {isSubOpen ? (
                                                    <ChevronUp size={16} />
                                                  ) : (
                                                    <ChevronDown size={16} />
                                                  )}
                                                </button>
                                              </div>

                                              {isSubOpen && (
                                                <div className="space-y-1 border-t border-slate-200 bg-white p-2">
                                                  {section.filters.map(
                                                    (filterLabel) => (
                                                      <Link
                                                        key={filterLabel}
                                                        to={buildFilterLink(
                                                          menu.route,
                                                          section.slug,
                                                          filterLabel
                                                        )}
                                                        onClick={() =>
                                                          setIsMenuOpen(false)
                                                        }
                                                        className="block rounded-lg px-2 py-2 text-[12px] font-medium text-slate-700 transition hover:bg-slate-50"
                                                      >
                                                        {filterLabel}
                                                      </Link>
                                                    )
                                                  )}
                                                </div>
                                              )}
                                            </div>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                            <button
                              type="button"
                              onClick={handleLogout}
                              className="w-full rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm font-semibold text-red-600"
                            >
                              Logout
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="hidden items-center gap-1.5 xl:flex">
                    <Link
                      to="/location-data"
                      className="whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-[13px] font-medium text-white transition hover:bg-white/16"
                    >
                      City/State Wise Data
                    </Link>

                    <Link
                      to="/about-data"
                      className="whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-[13px] font-medium text-white transition hover:bg-white/16"
                    >
                      About Data
                    </Link>

                    <Link
                      to="/get-sample-data"
                      className="whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-[13px] font-medium text-white transition hover:bg-white/16"
                    >
                      Free Sample Data
                    </Link>

                    <div className="relative group hidden xl:block">
                      <button className="whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-[13px] font-medium text-white transition hover:bg-white/16">
                        Sales
                      </button>

                      <div className="absolute right-0 top-full z-50 mt-2 hidden w-[300px] rounded-xl bg-white p-4 shadow-lg group-hover:block">
                        <p className="text-center text-[13px] font-bold text-red-600">
                          FOR ANY DATA BUY / FREE SAMPLE
                        </p>

                        <div className="mt-2 flex items-center justify-center gap-2 text-[14px] font-semibold text-black">
                          📞 8587804924, 8287639551
                        </div>

                        <div className="mt-2 flex items-center justify-center gap-2 text-[14px] font-semibold text-black">
                          ✉️ sales@99datacd.com
                        </div>
                      </div>
                    </div>

                    <Link
                      to="/login"
                      className="whitespace-nowrap rounded-xl bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#0f1535] transition hover:bg-slate-100"
                    >
                      Login
                    </Link>
                  </div>

                  <div className="flex items-center gap-2 xl:hidden">
                    <div className="relative" ref={menuRef}>
                      <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b2452] text-white sm:h-10 sm:w-10"
                      >
                        {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
                      </button>

                      {isMenuOpen && (
                        <div className="fixed right-3 top-[72px] z-[180] max-h-[calc(100vh-88px)] w-[min(92vw,340px)] overflow-hidden rounded-[18px] border border-slate-200 bg-white text-slate-900 shadow-[0_18px_45px_rgba(15,21,53,0.18)]">
                          <div className="bg-gradient-to-r from-[#0f1535] to-[#1d2a63] px-3 py-3 text-white">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/75">
                              Welcome
                            </p>
                            <h3 className="mt-1 text-[15px] font-bold">
                              Browse Categories
                            </h3>
                            <p className="mt-1 text-[11px] text-white/75">
                              Explore services before login
                            </p>
                          </div>

                          <div className="max-h-[calc(100vh-160px)] overflow-y-auto p-2.5">
                            <div className="grid grid-cols-1 gap-2">
                              {beforeLoginQuickLinks.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <Link
                                    key={item.label}
                                    to={item.route}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5 transition hover:bg-slate-100"
                                  >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0f1535]">
                                      <Icon size={16} />
                                    </span>
                                    <span className="text-[12px] font-semibold text-slate-800">
                                      {item.label}
                                    </span>
                                  </Link>
                                );
                              })}

                              <button
                                type="button"
                                onClick={() => {
                                  setIsMenuOpen(false);
                                  handleEnquiryClick();
                                }}
                                className="flex items-center gap-2.5 rounded-xl bg-violet-50 px-3 py-2.5 transition hover:bg-violet-100"
                              >
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-violet-600">
                                  <MessageCircleMore size={16} />
                                </span>
                                <span className="text-[12px] font-semibold text-slate-800">
                                  Enquiry
                                </span>
                              </button>
                            </div>

                            <div className="mt-4 space-y-2">
                              {mobileMenuData.map((menu) => {
                                const Icon = categoryIconMap[menu.category];
                                const isOpen = openMenuSections[menu.category];

                                return (
                                  <div
                                    key={menu.category}
                                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                                  >
                                    <button
                                      type="button"
                                      onClick={() =>
                                        toggleMenuSection(menu.category)
                                      }
                                      className="flex w-full items-center justify-between px-3 py-2.5 text-left"
                                    >
                                      <span className="flex items-center gap-3">
                                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0f1535]">
                                          <Icon size={16} />
                                        </span>
                                        <span>
                                          <p className="text-[13px] font-semibold text-slate-900">
                                            {categoryLabelMap[menu.category]}
                                          </p>
                                          <p className="text-[10px] text-slate-500">
                                            {menu.sections.length} sections
                                          </p>
                                        </span>
                                      </span>

                                      {isOpen ? (
                                        <ChevronUp
                                          size={18}
                                          className="text-slate-500"
                                        />
                                      ) : (
                                        <ChevronDown
                                          size={18}
                                          className="text-slate-500"
                                        />
                                      )}
                                    </button>

                                    {isOpen && (
                                      <div className="border-t border-slate-200 bg-white px-3 py-3">
                                        <Link
                                          to={menu.route}
                                          onClick={() => setIsMenuOpen(false)}
                                          className="mb-3 block rounded-xl bg-[#0f1535] px-3 py-2.5 text-[13px] font-semibold text-white"
                                        >
                                          {categoryLabelMap[menu.category]}
                                        </Link>

                                        <div className="space-y-2">
                                          {menu.sections.map((section) => {
                                            const sectionKey = `${menu.category}_${section.slug}`;
                                            const isSubOpen =
                                              openSubMenuSections[sectionKey];

                                            return (
                                              <div
                                                key={section.slug}
                                                className="overflow-hidden rounded-xl border border-slate-200"
                                              >
                                                <div className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-2.5">
                                                  <Link
                                                    to={`${menu.route}?sub=${encodeURIComponent(
                                                      section.slug
                                                    )}`}
                                                    onClick={() =>
                                                      setIsMenuOpen(false)
                                                    }
                                                    className="text-[13px] font-semibold text-slate-800"
                                                  >
                                                    {section.label}
                                                  </Link>

                                                  <button
                                                    type="button"
                                                    onClick={() =>
                                                      toggleSubMenuSection(
                                                        sectionKey
                                                      )
                                                    }
                                                    className="rounded-lg p-1 text-slate-500"
                                                  >
                                                    {isSubOpen ? (
                                                      <ChevronUp size={16} />
                                                    ) : (
                                                      <ChevronDown size={16} />
                                                    )}
                                                  </button>
                                                </div>

                                                {isSubOpen && (
                                                  <div className="space-y-1 border-t border-slate-200 bg-white p-2">
                                                    {section.filters.map(
                                                      (filterLabel) => (
                                                        <Link
                                                          key={filterLabel}
                                                          to={buildFilterLink(
                                                            menu.route,
                                                            section.slug,
                                                            filterLabel
                                                          )}
                                                          onClick={() =>
                                                            setIsMenuOpen(false)
                                                          }
                                                          className="block rounded-lg px-2 py-2 text-[12px] font-medium text-slate-700 transition hover:bg-slate-50"
                                                        >
                                                          {filterLabel}
                                                        </Link>
                                                      )
                                                    )}
                                                  </div>
                                                )}
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <Link
                      to="/login"
                      className="flex h-9 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-[#0f1535] transition hover:bg-slate-100 sm:h-10"
                    >
                      Login
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>

          <div
            ref={desktopCategoryAreaRef}
            className="relative hidden border-t border-[#1d2656] lg:block"
            onMouseLeave={() => setHoveredCategory(null)}
          >
            <div className="mx-auto max-w-[1400px] px-3 sm:px-4 lg:px-5">
              <div className="flex items-center gap-4 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {topCategories.map((category) => {
                  const Icon = categoryIconMap[category];
                  const active = isCategoryActive(category);

                  return (
                    <Link
                      key={category}
                      to={categoryRouteMap[category]}
                      onMouseEnter={() => setHoveredCategory(category)}
                      className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-[13px] font-semibold transition lg:text-[14px] ${
                        active
                          ? "bg-white text-[#0f1535] shadow-sm"
                          : "text-white/95 hover:bg-[#1b2452]"
                      }`}
                    >
                      <Icon size={16} />
                      <span>{categoryLabelMap[category]}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {hoveredCategory && activeDesktopMenu && (
              <div className="absolute left-0 top-full z-[160] w-full">
                <div className="mx-auto max-w-[1400px] px-3 sm:px-4 lg:px-5">
                  <div
                    className="rounded-2xl bg-white text-slate-900 shadow-2xl"
                    onMouseEnter={() => setHoveredCategory(hoveredCategory)}
                  >
                    <div className="border-b border-slate-200 px-6 py-4">
                      <Link
                        to={activeDesktopMenu.route}
                        onClick={() => setHoveredCategory(null)}
                        className="text-[14px] font-semibold text-blue-600 hover:underline"
                      >
                        {categoryLabelMap[hoveredCategory]}
                      </Link>
                    </div>

                    <div className="grid max-h-[460px] grid-cols-3 gap-0 overflow-y-auto xl:grid-cols-4">
                      {activeDesktopMenu.sections.map((section) => (
                        <div
                          key={section.slug}
                          className="border-r border-slate-100 px-6 py-5 last:border-r-0"
                        >
                          <Link
                            to={`${activeDesktopMenu.route}?sub=${encodeURIComponent(
                              section.slug
                            )}`}
                            onClick={() => setHoveredCategory(null)}
                            className="mb-3 block text-[14px] font-bold text-[#0f1535] hover:text-red-500"
                          >
                            {section.label}
                          </Link>

                          <div className="space-y-2">
                            {section.filters.map((filterLabel) => (
                              <Link
                                key={filterLabel}
                                to={buildFilterLink(
                                  activeDesktopMenu.route,
                                  section.slug,
                                  filterLabel
                                )}
                                onClick={() => setHoveredCategory(null)}
                                className="block text-[13px] font-medium text-slate-700 transition hover:text-red-500"
                              >
                                {filterLabel}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {isMobileSearchOpen && (
            <div className="mx-auto max-w-[1400px] px-3 pb-3 sm:px-4 md:hidden">
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <div className="flex flex-1 items-center rounded-2xl bg-white px-3 shadow-sm">
                  <Search size={18} className="shrink-0 text-gray-500" />
                  <input
                    ref={mobileSearchInputRef}
                    type="text"
                    placeholder="Search datasets, categories..."
                    className="w-full bg-transparent px-2 py-3 text-sm text-black outline-none"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setIsMobileSearchOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1b2452] text-white"
                >
                  <X size={18} />
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      {user && isLocationOpen && (
        <div className="fixed inset-0 z-[90] flex items-end bg-black/40 lg:hidden">
          <div
            ref={mobileLocationSheetRef}
            className="max-h-[85vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-5 text-black shadow-2xl"
          >
            {renderLocationContent()}
          </div>
        </div>
      )}
    </>
  );
}

// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useEffect, useMemo, useRef, useState } from "react";
// import { getCartCount, getWishlistCount } from "../utils/cart";
// import {
//   Search,
//   ShoppingCart,
//   User,
//   MapPin,
//   Heart,
//   ChevronDown,
//   X,
//   MessageCircleMore,
//   Menu,
//   PackageCheck,
//   Home,
//   HeartPulse,
//   Bed,
//   GraduationCap,
//   Globe2,
//   ChevronRight,
//   ChevronUp,
// } from "lucide-react";

// const stateCityMap = {
//   "Andhra Pradesh": [
//     "Vijayawada",
//     "Guntur",
//     "Visakhapatnam",
//     "Nellore",
//     "Tirupati",
//     "Kurnool",
//   ],
//   Telangana: [
//     "Hyderabad",
//     "Warangal",
//     "Karimnagar",
//     "Khammam",
//     "Nizamabad",
//     "Mahabubnagar",
//   ],
// };

// const categoryRouteMap = {
//   "Real Estate": "/category/real-estate",
//   Hospitals: "/category/hospitals",
//   Hostels: "/category/hostels",
//   "Education Institutes": "/category/education",
//   Overseas: "/category/overseas",
// };

// const categoryLabelMap = {
//   "Real Estate": "Real Estate",
//   Hospitals: "Hospitals",
//   Hostels: "Hostels",
//   "Education Institutes": "Education",
//   Overseas: "Overseas",
// };

// const categoryIconMap = {
//   "Real Estate": Home,
//   Hospitals: HeartPulse,
//   Hostels: Bed,
//   "Education Institutes": GraduationCap,
//   Overseas: Globe2,
// };

// const categoryMenuConfig = {
//   "Real Estate": [
//     {
//       label: "Builders",
//       slug: "builders",
//       filters: [
//         "Premium Builders in Hyderabad",
//         "Residential Builders in Vijayawada",
//         "Commercial Builders in Visakhapatnam",
//         "Apartment Builders in Guntur",
//       ],
//     },
//     {
//       label: "Property Dealers",
//       slug: "property-dealers",
//       filters: [
//         "Trusted Dealers in Hyderabad",
//         "Residential Dealers in Vijayawada",
//         "Commercial Dealers in Visakhapatnam",
//         "Verified Dealers in Guntur",
//       ],
//     },
//     {
//       label: "Apartment Developers",
//       slug: "apartment-developers",
//       filters: [
//         "Premium Apartments in Hyderabad",
//         "Gated Community Developers",
//         "Luxury Apartment Projects",
//         "Affordable Apartment Developers",
//       ],
//     },
//     {
//       label: "Plot Sellers",
//       slug: "plot-sellers",
//       filters: [
//         "Open Plots in Hyderabad",
//         "Residential Plots in Vijayawada",
//         "Affordable Plots in Guntur",
//         "Verified Plot Sellers",
//       ],
//     },
//     {
//       label: "Luxury Villas",
//       slug: "luxury-villas",
//       filters: [
//         "Luxury Villas in Hyderabad",
//         "Premium Villas in Vijayawada",
//         "Gated Villas in Visakhapatnam",
//         "Ready to Move Villas",
//       ],
//     },
//   ],
//   Hospitals: [
//     {
//       label: "Hospitals",
//       slug: "hospitals",
//       filters: [
//         "Multi Speciality Hospitals",
//         "24/7 Hospitals",
//         "Emergency Hospitals",
//         "Top Rated Private Hospitals",
//       ],
//     },
//     {
//       label: "Doctors",
//       slug: "doctors",
//       filters: [
//         "Specialist Doctors",
//         "General Physicians",
//         "Verified Doctors",
//         "Top Rated Doctors",
//       ],
//     },
//     {
//       label: "Diagnostic Centers",
//       slug: "diagnostic-centers",
//       filters: [
//         "Labs",
//         "Scans",
//         "Blood Tests",
//         "Verified Diagnostic Centers",
//       ],
//     },
//     {
//       label: "Emergency Care",
//       slug: "emergency-care",
//       filters: [
//         "24/7 Emergency Care",
//         "Critical Care",
//         "Ambulance Services",
//         "Verified Emergency Centers",
//       ],
//     },
//   ],
//   Hostels: [
//     {
//       label: "Boys Hostels",
//       slug: "boys-hostels",
//       filters: ["Near College", "Affordable", "AC Rooms", "Verified"],
//     },
//     {
//       label: "Girls Hostels",
//       slug: "girls-hostels",
//       filters: ["Safe", "Near College", "AC Rooms", "Verified"],
//     },
//     {
//       label: "Student Hostels",
//       slug: "student-hostels",
//       filters: ["Students", "Shared Rooms", "Affordable", "Popular"],
//     },
//     {
//       label: "PG Rooms",
//       slug: "pg-rooms",
//       filters: ["PG", "Private Rooms", "AC Rooms", "Verified"],
//     },
//   ],
//   "Education Institutes": [
//     {
//       label: "Schools",
//       slug: "schools",
//       filters: ["CBSE", "ICSE", "Private", "Government"],
//     },
//     {
//       label: "Colleges",
//       slug: "colleges",
//       filters: ["Engineering", "Degree", "Autonomous", "Top Placement"],
//     },
//     {
//       label: "Coaching Centers",
//       slug: "coaching-centers",
//       filters: ["NEET", "JEE", "EAMCET", "Competitive Exams"],
//     },
//     {
//       label: "Skill Training Institutes",
//       slug: "skill-training-institutes",
//       filters: [
//         "Software Training",
//         "Job Training",
//         "Short Term",
//         "Certification",
//       ],
//     },
//   ],
//   Overseas: [
//     {
//       label: "Study Abroad",
//       slug: "study-abroad",
//       filters: ["Admissions", "Visa Help", "Popular", "Verified"],
//     },
//     {
//       label: "Visa Services",
//       slug: "visa-services",
//       filters: ["Student Visa", "Tourist Visa", "Work Visa", "Verified"],
//     },
//     {
//       label: "Immigration Consultants",
//       slug: "immigration-consultants",
//       filters: ["Canada PR", "Migration", "Verified", "Top Rated"],
//     },
//     {
//       label: "Overseas Jobs",
//       slug: "overseas-jobs",
//       filters: ["Jobs", "Work Permit", "Popular", "Verified"],
//     },
//   ],
// };

// function getBoughtCount() {
//   try {
//     const user = JSON.parse(localStorage.getItem("user") || "null");
//     if (!user?.email) return 0;

//     const bought = JSON.parse(
//       localStorage.getItem(`bought_${user.email}`) || "[]"
//     );

//     return Array.isArray(bought) ? bought.length : 0;
//   } catch {
//     return 0;
//   }
// }

// function normalizeCompare(value) {
//   return String(value || "").trim().toLowerCase();
// }

// function buildSelectedLocations(state, cities) {
//   if (!state) return [];
//   if (!cities || cities.length === 0) return [state];
//   return [state, ...cities];
// }

// function getSavedLocationData() {
//   const savedState = localStorage.getItem("selectedState") || "";
//   const savedCitiesRaw = localStorage.getItem("selectedCities");
//   const savedLocationsRaw = localStorage.getItem("selectedLocations");

//   let savedCities = [];
//   let savedLocations = [];

//   try {
//     savedCities = savedCitiesRaw ? JSON.parse(savedCitiesRaw) : [];
//   } catch {
//     savedCities = [];
//   }

//   try {
//     savedLocations = savedLocationsRaw ? JSON.parse(savedLocationsRaw) : [];
//   } catch {
//     savedLocations = [];
//   }

//   if (!savedLocations.length && savedState) {
//     savedLocations = buildSelectedLocations(savedState, savedCities);
//   }

//   return {
//     selectedState: savedState,
//     selectedCities: Array.isArray(savedCities) ? savedCities : [],
//     selectedLocations: Array.isArray(savedLocations) ? savedLocations : [],
//   };
// }

// function dispatchLocationChange() {
//   const payload = getSavedLocationData();

//   window.dispatchEvent(new Event("locationUpdated"));
//   window.dispatchEvent(new Event("locationFilterChanged"));
//   window.dispatchEvent(
//     new CustomEvent("appLocationChanged", {
//       detail: payload,
//     })
//   );
// }

// function buildDesktopMenuData() {
//   return Object.entries(categoryMenuConfig).map(([category, sections]) => ({
//     category,
//     route: categoryRouteMap[category],
//     sections,
//   }));
// }

// function buildMobileMenuData() {
//   return Object.entries(categoryMenuConfig).map(([category, sections]) => ({
//     category,
//     route: categoryRouteMap[category],
//     sections,
//   }));
// }

// function buildFilterLink(route, subSlug, filterLabel) {
//   const params = new URLSearchParams();
//   params.set("sub", subSlug);
//   if (filterLabel) {
//     params.append("tag", filterLabel);
//   }
//   return `${route}?${params.toString()}`;
// }

// export default function Navbar() {
//   const navigate = useNavigate();
//   const pageLocation = useLocation();

//   const locationRef = useRef(null);
//   const mobileLocationSheetRef = useRef(null);
//   const mobileSearchInputRef = useRef(null);
//   const menuRef = useRef(null);
//   const desktopCategoryAreaRef = useRef(null);

//   const [search, setSearch] = useState("");
//   const [wishlistCount, setWishlistCount] = useState(getWishlistCount());
//   const [cartCount, setCartCount] = useState(getCartCount());
//   const [boughtCount, setBoughtCount] = useState(getBoughtCount());
//   const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [openMenuSections, setOpenMenuSections] = useState({});
//   const [openSubMenuSections, setOpenSubMenuSections] = useState({});
//   const [isLocationOpen, setIsLocationOpen] = useState(false);
//   const [hoveredCategory, setHoveredCategory] = useState(null);

//   const [user, setUser] = useState(() => {
//     const saved = localStorage.getItem("user");
//     return saved ? JSON.parse(saved) : null;
//   });

//   const savedLocation = getSavedLocationData();

//   const [selectedState, setSelectedState] = useState(savedLocation.selectedState);
//   const [selectedCities, setSelectedCities] = useState(savedLocation.selectedCities);

//   const [tempState, setTempState] = useState(savedLocation.selectedState);
//   const [tempCities, setTempCities] = useState(savedLocation.selectedCities);

//   const desktopMenuData = useMemo(() => buildDesktopMenuData(), []);
//   const mobileMenuData = useMemo(() => buildMobileMenuData(), []);

//   const topCategories = [
//     "Real Estate",
//     "Hospitals",
//     "Hostels",
//     "Education Institutes",
//     "Overseas",
//   ];

//   const activeDesktopMenu = desktopMenuData.find(
//     (item) => item.category === hoveredCategory
//   );

//   useEffect(() => {
//     const updateCounts = () => {
//       setCartCount(getCartCount());
//       setWishlistCount(getWishlistCount());
//       setBoughtCount(getBoughtCount());
//     };

//     const syncLocation = () => {
//       const locationData = getSavedLocationData();
//       setSelectedState(locationData.selectedState);
//       setSelectedCities(locationData.selectedCities);
//       setTempState(locationData.selectedState);
//       setTempCities(locationData.selectedCities);
//     };

//     const syncUser = () => {
//       const savedUser = localStorage.getItem("user");
//       setUser(savedUser ? JSON.parse(savedUser) : null);
//       setBoughtCount(getBoughtCount());

//       if (!savedUser) {
//         setIsMenuOpen(false);
//         setIsLocationOpen(false);
//         setHoveredCategory(null);
//       }
//     };

//     const handleAppLocationChanged = (event) => {
//       const detail = event.detail || {};
//       const nextState = detail.selectedState || "";
//       const nextCities = Array.isArray(detail.selectedCities)
//         ? detail.selectedCities
//         : [];

//       setSelectedState(nextState);
//       setSelectedCities(nextCities);
//       setTempState(nextState);
//       setTempCities(nextCities);
//     };

//     updateCounts();
//     syncLocation();
//     syncUser();

//     window.addEventListener("cartUpdated", updateCounts);
//     window.addEventListener("wishlistUpdated", updateCounts);
//     window.addEventListener("locationUpdated", syncLocation);
//     window.addEventListener("locationFilterChanged", syncLocation);
//     window.addEventListener("appLocationChanged", handleAppLocationChanged);
//     window.addEventListener("authChanged", syncUser);
//     window.addEventListener("storage", syncLocation);
//     window.addEventListener("storage", syncUser);

//     return () => {
//       window.removeEventListener("cartUpdated", updateCounts);
//       window.removeEventListener("wishlistUpdated", updateCounts);
//       window.removeEventListener("locationUpdated", syncLocation);
//       window.removeEventListener("locationFilterChanged", syncLocation);
//       window.removeEventListener("appLocationChanged", handleAppLocationChanged);
//       window.removeEventListener("authChanged", syncUser);
//       window.removeEventListener("storage", syncLocation);
//       window.removeEventListener("storage", syncUser);
//     };
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       const clickedInsideDesktopLocation =
//         locationRef.current && locationRef.current.contains(event.target);

//       const clickedInsideMobileLocation =
//         mobileLocationSheetRef.current &&
//         mobileLocationSheetRef.current.contains(event.target);

//       if (!clickedInsideDesktopLocation && !clickedInsideMobileLocation) {
//         setIsLocationOpen(false);
//       }

//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setIsMenuOpen(false);
//       }

//       if (
//         desktopCategoryAreaRef.current &&
//         !desktopCategoryAreaRef.current.contains(event.target)
//       ) {
//         setHoveredCategory(null);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     document.addEventListener("touchstart", handleClickOutside);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("touchstart", handleClickOutside);
//     };
//   }, []);

//   useEffect(() => {
//     if (isMobileSearchOpen && mobileSearchInputRef.current) {
//       mobileSearchInputRef.current.focus();
//     }
//   }, [isMobileSearchOpen]);

//   const availableCities = tempState ? stateCityMap[tempState] || [] : [];

//   const handleSearch = (e) => {
//     e.preventDefault();

//     const rawQuery = search.trim().toLowerCase();
//     if (!rawQuery) return;

//     const normalizedQuery = rawQuery.replace(/\s+/g, "").replace(/-/g, "");

//     const categoryMatch = Object.entries(categoryRouteMap).find(
//       ([categoryName]) => {
//         const normalizedCategory = categoryName
//           .toLowerCase()
//           .replace(/\s+/g, "")
//           .replace(/-/g, "");

//         return normalizedCategory === normalizedQuery;
//       }
//     );

//     if (categoryMatch) {
//       navigate(categoryMatch[1]);
//       setSearch("");
//       setIsMobileSearchOpen(false);
//       setIsMenuOpen(false);
//       return;
//     }

//     const allCategoryItems = Object.values(categoryMenuConfig).flatMap((sections) =>
//       sections.map((section) => ({
//         title: section.label,
//         slug: section.slug,
//       }))
//     );

//     const itemMatch = allCategoryItems.find((item) => {
//       return (
//         item.title?.toLowerCase().includes(rawQuery) ||
//         item.slug?.toLowerCase().includes(rawQuery)
//       );
//     });

//     if (itemMatch) {
//       const parentEntry = Object.entries(categoryMenuConfig).find(([, sections]) =>
//         sections.some((section) => section.slug === itemMatch.slug)
//       );

//       if (parentEntry) {
//         const parentRoute = categoryRouteMap[parentEntry[0]];
//         navigate(`${parentRoute}?sub=${encodeURIComponent(itemMatch.slug)}`);
//         setSearch("");
//         setIsMobileSearchOpen(false);
//         setIsMenuOpen(false);
//         return;
//       }
//     }

//     navigate(`/location-data?search=${encodeURIComponent(rawQuery)}`);
//     setSearch("");
//     setIsMobileSearchOpen(false);
//     setIsMenuOpen(false);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//     window.dispatchEvent(new Event("authChanged"));
//     setIsMenuOpen(false);
//     setIsLocationOpen(false);
//     setHoveredCategory(null);
//     navigate("/login");
//   };

//   const handleEnquiryClick = () => {
//     setIsMenuOpen(false);
//     navigate("/enquiry");
//   };

//   const handleStateSelect = (state) => {
//     if (normalizeCompare(tempState) !== normalizeCompare(state)) {
//       setTempState(state);
//       setTempCities([]);
//     }
//   };

//   const handleCityToggle = (city) => {
//     setTempCities((prev) =>
//       prev.includes(city)
//         ? prev.filter((item) => item !== city)
//         : [...prev, city]
//     );
//   };

//   const handleApplyLocation = () => {
//     if (!tempState) return;

//     const cleanedCities = Array.from(new Set(tempCities.filter(Boolean)));
//     const unifiedLocations = buildSelectedLocations(tempState, cleanedCities);

//     localStorage.setItem("selectedState", tempState);
//     localStorage.setItem("selectedCities", JSON.stringify(cleanedCities));
//     localStorage.setItem("selectedLocations", JSON.stringify(unifiedLocations));

//     setSelectedState(tempState);
//     setSelectedCities(cleanedCities);
//     setTempState(tempState);
//     setTempCities(cleanedCities);

//     dispatchLocationChange();
//     setIsLocationOpen(false);
//   };

//   const handleClearLocation = () => {
//     localStorage.setItem("selectedState", "");
//     localStorage.setItem("selectedCities", JSON.stringify([]));
//     localStorage.setItem("selectedLocations", JSON.stringify([]));

//     setSelectedState("");
//     setSelectedCities([]);
//     setTempState("");
//     setTempCities([]);

//     dispatchLocationChange();
//     setIsLocationOpen(false);
//   };

//   const toggleMenuSection = (category) => {
//     setOpenMenuSections((prev) => ({
//       ...prev,
//       [category]: !prev[category],
//     }));
//   };

//   const toggleSubMenuSection = (key) => {
//     setOpenSubMenuSections((prev) => ({
//       ...prev,
//       [key]: !prev[key],
//     }));
//   };

//   const locationLabel = useMemo(() => {
//     if (!selectedState) return "Location";

//     if (selectedCities.length === 0) {
//       return `${selectedState} | All Cities`;
//     }

//     if (selectedCities.length === 1) {
//       return `${selectedState} | ${selectedCities[0]}`;
//     }

//     return `${selectedState} | ${selectedCities.length} Cities`;
//   }, [selectedState, selectedCities]);

//   const isCategoryActive = (category) => {
//     const route = categoryRouteMap[category];
//     return (
//       pageLocation.pathname === route ||
//       pageLocation.pathname.startsWith(`${route}/`)
//     );
//   };

//   const renderLocationContent = () => (
//     <>
//       <div className="flex items-center justify-between">
//         <div>
//           <h3 className="text-[16px] font-bold text-[#0f1535] sm:text-[17px] md:text-[18px]">
//             Select Location
//           </h3>
//           <p className="mt-1 text-[11px] text-slate-500 sm:text-[12px] md:text-[13px]">
//             Choose one state and multiple cities.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => setIsLocationOpen(false)}
//           className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
//         >
//           <X size={16} />
//         </button>
//       </div>

//       <div className="mt-5">
//         <p className="mb-3 text-[12px] font-semibold text-slate-800 sm:text-[13px]">
//           Select State
//         </p>

//         <div className="flex flex-wrap gap-2 sm:gap-3">
//           {Object.keys(stateCityMap).map((state) => (
//             <button
//               key={state}
//               type="button"
//               onClick={() => handleStateSelect(state)}
//               className={`rounded-2xl px-3 py-2 text-[11px] font-semibold transition sm:px-4 sm:py-2.5 sm:text-[12px] md:text-[13px] ${
//                 tempState === state
//                   ? "bg-[#0f1535] text-white"
//                   : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
//               }`}
//             >
//               {state}
//             </button>
//           ))}
//         </div>
//       </div>

//       {tempState && (
//         <div className="mt-5">
//           <p className="mb-3 text-[12px] font-semibold text-slate-800 sm:text-[13px]">
//             Select Cities
//           </p>

//           <div className="flex flex-wrap gap-2">
//             {availableCities.map((city) => {
//               const active = tempCities.includes(city);

//               return (
//                 <button
//                   key={city}
//                   type="button"
//                   onClick={() => handleCityToggle(city)}
//                   className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold transition sm:px-4 sm:py-2 sm:text-[11px] md:text-[12px] ${
//                     active
//                       ? "border-[#0f1535] bg-[#0f1535] text-white"
//                       : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
//                   }`}
//                 >
//                   {city}
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       )}

//       <div className="mt-5 rounded-2xl bg-slate-50 p-4">
//         <p className="text-[11px] text-slate-700 sm:text-[12px] md:text-[13px]">
//           <span className="font-bold text-slate-900">State:</span>{" "}
//           {tempState || "Not selected"}
//         </p>

//         <p className="mt-1 text-[11px] text-slate-700 sm:text-[12px] md:text-[13px]">
//           <span className="font-bold text-slate-900">Cities:</span>{" "}
//           {tempState
//             ? tempCities.length > 0
//               ? tempCities.join(", ")
//               : "All cities in selected state"
//             : "Select state first"}
//         </p>
//       </div>

//       <div className="mt-5 flex items-center justify-between gap-3">
//         <button
//           type="button"
//           onClick={handleClearLocation}
//           className="rounded-xl border border-slate-300 px-4 py-2.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-[12px] md:text-[13px]"
//         >
//           Clear
//         </button>

//         <button
//           type="button"
//           onClick={handleApplyLocation}
//           disabled={!tempState}
//           className={`rounded-xl px-5 py-2.5 text-[11px] font-bold text-white transition sm:text-[12px] md:text-[13px] ${
//             tempState
//               ? "bg-red-600 hover:bg-red-700"
//               : "cursor-not-allowed bg-slate-300"
//           }`}
//         >
//           Apply Location
//         </button>
//       </div>
//     </>
//   );

//   const ActionBadge = ({ count }) =>
//     count > 0 ? (
//       <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#ff7a45] px-1 text-[10px] font-semibold text-white">
//         {count}
//       </span>
//     ) : null;

//   return (
//     <>
//       <header className="sticky top-0 z-[130] w-full bg-[#0f1535] text-white shadow-lg">
//         <div className="mx-auto max-w-[1400px] px-3 sm:px-4 md:px-5 lg:px-5">
//           <div className="flex items-center justify-between gap-2 py-3 md:gap-3">
//             <Link
//               to="/"
//               className="flex min-w-0 items-center gap-2.5 sm:gap-3 md:gap-4"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 text-sm font-black sm:h-10 sm:w-10 sm:text-base md:ml-1 lg:h-11 lg:w-11 lg:text-lg">
//                 JK
//               </div>

//               <div className="min-w-0">
//                 <h1 className="truncate text-[12px] font-black leading-none sm:text-[13px] md:text-[14px] lg:text-[17px]">
//                   Justklick
//                 </h1>
//                 <p className="truncate text-[8px] text-gray-300 sm:text-[9px] md:text-[10px] lg:text-[11px]">
//                   Business Data Platform
//                 </p>
//               </div>
//             </Link>

//             <form
//               onSubmit={handleSearch}
//               className="hidden min-w-0 lg:ml-8 lg:flex lg:w-full lg:max-w-[420px] xl:ml-10 xl:max-w-[520px]"
//             >
//               <div className="flex w-full items-center rounded-2xl bg-white px-3 shadow-sm">
//                 <Search size={18} className="shrink-0 text-gray-500" />
//                 <input
//                   type="text"
//                   placeholder="Search datasets, categories..."
//                   className="w-full bg-transparent px-2 py-3 text-sm text-black outline-none"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                 />
//               </div>
//             </form>

//             <div className="ml-auto flex items-center gap-2 sm:gap-2.5 md:gap-3 lg:gap-2">
//               <button
//                 type="button"
//                 onClick={() => setIsMobileSearchOpen(true)}
//                 className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b2452] text-white lg:hidden"
//               >
//                 <Search size={17} />
//               </button>

//               {user ? (
//                 <>
//                   <div className="relative" ref={locationRef}>
//                     <button
//                       type="button"
//                       onClick={() => setIsLocationOpen((prev) => !prev)}
//                       className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b2452] text-white lg:hidden"
//                       title={locationLabel}
//                     >
//                       <MapPin size={17} />
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => setIsLocationOpen((prev) => !prev)}
//                       className="hidden h-10 max-w-[230px] items-center gap-2 rounded-xl bg-[#1b2452] px-3 text-[11px] font-medium text-white lg:flex xl:max-w-[260px] xl:text-[12px]"
//                     >
//                       <MapPin size={16} className="shrink-0" />
//                       <span className="truncate text-left">{locationLabel}</span>
//                       <ChevronDown size={15} className="shrink-0" />
//                     </button>

//                     {isLocationOpen && (
//                       <div className="absolute right-0 top-full z-[150] mt-3 hidden w-[min(92vw,390px)] rounded-[24px] bg-white p-5 text-black shadow-2xl lg:block">
//                         {renderLocationContent()}
//                       </div>
//                     )}
//                   </div>

//                   <button
//                     type="button"
//                     onClick={handleEnquiryClick}
//                     className="hidden h-10 items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#0f1535] transition hover:bg-slate-100 xl:flex"
//                   >
//                     <MessageCircleMore size={17} />
//                     Enquiry
//                   </button>

//                   <Link
//                     to="/wishlist"
//                     className="relative hidden h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#1f2937] lg:flex"
//                   >
//                     <Heart size={17} strokeWidth={2} />
//                     <ActionBadge count={wishlistCount} />
//                   </Link>

//                   <Link
//                     to="/cart"
//                     className="relative hidden h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#1f2937] lg:flex"
//                   >
//                     <ShoppingCart size={17} strokeWidth={2} />
//                     <ActionBadge count={cartCount} />
//                   </Link>

//                   <Link
//                     to="/buy-items"
//                     className="relative hidden h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#1f2937] lg:flex"
//                   >
//                     <PackageCheck size={17} strokeWidth={2} />
//                     <ActionBadge count={boughtCount} />
//                   </Link>

//                   <Link
//                     to="/profile"
//                     className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d1d5db] text-[#374151] sm:h-10 sm:w-10"
//                   >
//                     <User size={17} strokeWidth={2} />
//                   </Link>

//                   <div className="relative" ref={menuRef}>
//                     <button
//                       type="button"
//                       onClick={() => setIsMenuOpen((prev) => !prev)}
//                       className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b2452] text-white lg:hidden"
//                     >
//                       {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
//                     </button>

//                     {isMenuOpen && (
//                       <div className="absolute right-0 top-full z-[140] mt-3 max-h-[78vh] w-[340px] overflow-hidden rounded-[24px] border border-slate-200 bg-white text-slate-900 shadow-[0_20px_60px_rgba(15,21,53,0.22)]">
//                         <div className="bg-gradient-to-r from-[#0f1535] to-[#1d2a63] px-4 py-4 text-white">
//                           <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/75">
//                             Menu
//                           </p>
//                           <h3 className="mt-1 text-[17px] font-bold">
//                             Browse Categories
//                           </h3>
//                           <p className="mt-1 text-[12px] text-white/75">
//                             Categories and quick actions
//                           </p>
//                         </div>

//                         <div className="max-h-[calc(78vh-84px)] overflow-y-auto p-3">
//                           <div className="grid grid-cols-2 gap-2">
//                             <Link
//                               to="/cart"
//                               onClick={() => setIsMenuOpen(false)}
//                               className="relative rounded-2xl bg-blue-50 px-3 py-3 text-center"
//                             >
//                               <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
//                                 <ShoppingCart size={18} />
//                               </div>
//                               <p className="mt-2 text-[12px] font-semibold text-slate-800">
//                                 Cart
//                               </p>
//                               {cartCount > 0 && (
//                                 <span className="absolute right-2 top-2 rounded-full bg-[#ff7a45] px-1.5 py-0.5 text-[10px] font-bold text-white">
//                                   {cartCount}
//                                 </span>
//                               )}
//                             </Link>

//                             <Link
//                               to="/wishlist"
//                               onClick={() => setIsMenuOpen(false)}
//                               className="relative rounded-2xl bg-rose-50 px-3 py-3 text-center"
//                             >
//                               <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-rose-600">
//                                 <Heart size={18} />
//                               </div>
//                               <p className="mt-2 text-[12px] font-semibold text-slate-800">
//                                 Wishlist
//                               </p>
//                               {wishlistCount > 0 && (
//                                 <span className="absolute right-2 top-2 rounded-full bg-[#ff7a45] px-1.5 py-0.5 text-[10px] font-bold text-white">
//                                   {wishlistCount}
//                                 </span>
//                               )}
//                             </Link>

//                             <Link
//                               to="/buy-items"
//                               onClick={() => setIsMenuOpen(false)}
//                               className="relative rounded-2xl bg-emerald-50 px-3 py-3 text-center"
//                             >
//                               <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-600">
//                                 <PackageCheck size={18} />
//                               </div>
//                               <p className="mt-2 text-[12px] font-semibold text-slate-800">
//                                 Bought
//                               </p>
//                               {boughtCount > 0 && (
//                                 <span className="absolute right-2 top-2 rounded-full bg-[#ff7a45] px-1.5 py-0.5 text-[10px] font-bold text-white">
//                                   {boughtCount}
//                                 </span>
//                               )}
//                             </Link>

//                             <button
//                               type="button"
//                               onClick={handleEnquiryClick}
//                               className="rounded-2xl bg-violet-50 px-3 py-3 text-center"
//                             >
//                               <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600">
//                                 <MessageCircleMore size={18} />
//                               </div>
//                               <p className="mt-2 text-[12px] font-semibold text-slate-800">
//                                 Enquiry
//                               </p>
//                             </button>
//                           </div>

//                           <div className="mt-4 space-y-2">
//                             {mobileMenuData.map((menu) => {
//                               const Icon = categoryIconMap[menu.category];
//                               const isOpen = openMenuSections[menu.category];

//                               return (
//                                 <div
//                                   key={menu.category}
//                                   className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
//                                 >
//                                   <button
//                                     type="button"
//                                     onClick={() => toggleMenuSection(menu.category)}
//                                     className="flex w-full items-center justify-between px-3 py-3 text-left"
//                                   >
//                                     <span className="flex items-center gap-3">
//                                       <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0f1535]">
//                                         <Icon size={18} />
//                                       </span>
//                                       <span>
//                                         <p className="text-[14px] font-semibold text-slate-900">
//                                           {categoryLabelMap[menu.category]}
//                                         </p>
//                                         <p className="text-[11px] text-slate-500">
//                                           {menu.sections.length} sections
//                                         </p>
//                                       </span>
//                                     </span>

//                                     {isOpen ? (
//                                       <ChevronUp size={18} className="text-slate-500" />
//                                     ) : (
//                                       <ChevronDown size={18} className="text-slate-500" />
//                                     )}
//                                   </button>

//                                   {isOpen && (
//                                     <div className="border-t border-slate-200 bg-white px-3 py-3">
//                                       <Link
//                                         to={menu.route}
//                                         onClick={() => setIsMenuOpen(false)}
//                                         className="mb-3 block rounded-xl bg-[#0f1535] px-3 py-2.5 text-[13px] font-semibold text-white"
//                                       >
//                                         {categoryLabelMap[menu.category]}
//                                       </Link>

//                                       <div className="space-y-2">
//                                         {menu.sections.map((section) => {
//                                           const sectionKey = `${menu.category}_${section.slug}`;
//                                           const isSubOpen =
//                                             openSubMenuSections[sectionKey];

//                                           return (
//                                             <div
//                                               key={section.slug}
//                                               className="overflow-hidden rounded-xl border border-slate-200"
//                                             >
//                                               <div className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-2.5">
//                                                 <Link
//                                                   to={`${menu.route}?sub=${encodeURIComponent(
//                                                     section.slug
//                                                   )}`}
//                                                   onClick={() => setIsMenuOpen(false)}
//                                                   className="text-[13px] font-semibold text-slate-800"
//                                                 >
//                                                   {section.label}
//                                                 </Link>

//                                                 <button
//                                                   type="button"
//                                                   onClick={() =>
//                                                     toggleSubMenuSection(sectionKey)
//                                                   }
//                                                   className="rounded-lg p-1 text-slate-500"
//                                                 >
//                                                   {isSubOpen ? (
//                                                     <ChevronUp size={16} />
//                                                   ) : (
//                                                     <ChevronDown size={16} />
//                                                   )}
//                                                 </button>
//                                               </div>

//                                               {isSubOpen && (
//                                                 <div className="space-y-1 border-t border-slate-200 bg-white p-2">
//                                                   {section.filters.map((filterLabel) => (
//                                                     <Link
//                                                       key={filterLabel}
//                                                       to={buildFilterLink(
//                                                         menu.route,
//                                                         section.slug,
//                                                         filterLabel
//                                                       )}
//                                                       onClick={() => setIsMenuOpen(false)}
//                                                       className="block rounded-lg px-2 py-2 text-[12px] font-medium text-slate-700 transition hover:bg-slate-50"
//                                                     >
//                                                       {filterLabel}
//                                                     </Link>
//                                                   ))}
//                                                 </div>
//                                               )}
//                                             </div>
//                                           );
//                                         })}
//                                       </div>
//                                     </div>
//                                   )}
//                                 </div>
//                               );
//                             })}
//                           </div>

//                           <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
//                             <button
//                               type="button"
//                               onClick={handleLogout}
//                               className="w-full rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm font-semibold text-red-600"
//                             >
//                               Logout
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   <button
//                     type="button"
//                     onClick={handleEnquiryClick}
//                     className="hidden h-10 items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#0f1535] transition hover:bg-slate-100 lg:flex"
//                   >
//                     <MessageCircleMore size={17} />
//                     Enquiry
//                   </button>

//                   <div className="flex items-center gap-2 md:gap-3 lg:hidden">
//                     <button
//                       type="button"
//                       onClick={handleEnquiryClick}
//                       className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#0f1535] sm:h-10 sm:w-10"
//                     >
//                       <MessageCircleMore size={17} />
//                     </button>

//                     <Link
//                       to="/login"
//                       className="flex h-9 items-center justify-center rounded-xl bg-[#d1d5db] px-4 text-sm font-semibold text-[#374151] transition hover:bg-[#c4c9d1] sm:h-10"
//                     >
//                       Login
//                     </Link>
//                   </div>

//                   <Link
//                     to="/login"
//                     className="hidden h-10 items-center justify-center rounded-xl bg-[#d1d5db] px-4 text-sm font-semibold text-[#374151] transition hover:bg-[#c4c9d1] lg:flex"
//                   >
//                     Login
//                   </Link>
//                 </>
//               )}
//             </div>
//           </div>

//           {user && (
//             <div
//               ref={desktopCategoryAreaRef}
//               className="relative hidden border-t border-[#1d2656] lg:block"
//               onMouseLeave={() => setHoveredCategory(null)}
//             >
//               <div className="mx-auto max-w-[1400px] px-3 sm:px-4 lg:px-5">
//                 <div className="flex items-center gap-4 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//                   {topCategories.map((category) => {
//                     const Icon = categoryIconMap[category];
//                     const active = isCategoryActive(category);

//                     return (
//                       <Link
//                         key={category}
//                         to={categoryRouteMap[category]}
//                         onMouseEnter={() => setHoveredCategory(category)}
//                         className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-[13px] font-semibold transition lg:text-[15px] ${
//                           active
//                             ? "bg-white text-[#0f1535]"
//                             : "text-white hover:bg-[#1b2452]"
//                         }`}
//                       >
//                         <Icon size={16} />
//                         <span>{categoryLabelMap[category]}</span>
//                       </Link>
//                     );
//                   })}
//                 </div>
//               </div>

//               {hoveredCategory && activeDesktopMenu && (
//                 <div className="absolute left-0 top-full z-[160] w-full">
//                   <div className="mx-auto max-w-[1400px] px-3 sm:px-4 lg:px-5">
//                     <div
//                       className="rounded-2xl bg-white text-slate-900 shadow-2xl"
//                       onMouseEnter={() => setHoveredCategory(hoveredCategory)}
//                     >
//                       <div className="border-b border-slate-200 px-6 py-4">
//                         <Link
//                           to={activeDesktopMenu.route}
//                           onClick={() => setHoveredCategory(null)}
//                           className="text-[14px] font-semibold text-blue-600 hover:underline"
//                         >
//                           {categoryLabelMap[hoveredCategory]}
//                         </Link>
//                       </div>

//                       <div className="grid max-h-[460px] grid-cols-3 gap-0 overflow-y-auto xl:grid-cols-4">
//                         {activeDesktopMenu.sections.map((section) => (
//                           <div
//                             key={section.slug}
//                             className="border-r border-slate-100 px-6 py-5 last:border-r-0"
//                           >
//                             <Link
//                               to={`${activeDesktopMenu.route}?sub=${encodeURIComponent(
//                                 section.slug
//                               )}`}
//                               onClick={() => setHoveredCategory(null)}
//                               className="mb-3 block text-[14px] font-bold text-[#0f1535] hover:text-red-500"
//                             >
//                               {section.label}
//                             </Link>

//                             <div className="space-y-2">
//                               {section.filters.map((filterLabel) => (
//                                 <Link
//                                   key={filterLabel}
//                                   to={buildFilterLink(
//                                     activeDesktopMenu.route,
//                                     section.slug,
//                                     filterLabel
//                                   )}
//                                   onClick={() => setHoveredCategory(null)}
//                                   className="block text-[13px] font-medium text-slate-700 transition hover:text-red-500"
//                                 >
//                                   {filterLabel}
//                                 </Link>
//                               ))}
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}

//           {isMobileSearchOpen && (
//             <div className="mx-auto max-w-[1400px] px-3 pb-3 sm:px-4 lg:hidden">
//               <form onSubmit={handleSearch} className="flex items-center gap-2">
//                 <div className="flex flex-1 items-center rounded-2xl bg-white px-3 shadow-sm">
//                   <Search size={18} className="shrink-0 text-gray-500" />
//                   <input
//                     ref={mobileSearchInputRef}
//                     type="text"
//                     placeholder="Search datasets, categories..."
//                     className="w-full bg-transparent px-2 py-3 text-sm text-black outline-none"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                   />
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => setIsMobileSearchOpen(false)}
//                   className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1b2452] text-white"
//                 >
//                   <X size={18} />
//                 </button>
//               </form>
//             </div>
//           )}
//         </div>
//       </header>

//       {user && isLocationOpen && (
//         <div className="fixed inset-0 z-[90] flex items-end bg-black/40 lg:hidden">
//           <div
//             ref={mobileLocationSheetRef}
//             className="max-h-[85vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-5 text-black shadow-2xl"
//           >
//             {renderLocationContent()}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }