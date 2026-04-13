import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { showcaseGroups, detailPageData } from "../data/categoryDetails";
import {
  ChevronRight,
  X,
  ArrowUpDown,
  MapPin,
  Heart,
  ArrowLeft,
} from "lucide-react";

const categorySlugMap = {
  "real-estate": "Real Estate",
  hostels: "Hostels",
  hospitals: "Hospitals",
  overseas: "Overseas",
  education: "Education Institutes",
};

const sortOptions = [
  "Recommended",
  "Newest First",
  "Price: Low to High",
  "Price: High to Low",
];

const categoryRadioMap = {
  "real-estate": [
    { label: "Builders", value: "builders" },
    { label: "Property Dealers", value: "property-dealers" },
    { label: "Apartment Developers", value: "apartment-developers" },
    { label: "Plot Sellers", value: "plot-sellers" },
    { label: "Luxury Villas", value: "luxury-villas" },
  ],
  hospitals: [
    { label: "Hospitals", value: "hospitals" },
    { label: "Doctors", value: "doctors" },
    { label: "Diagnostic Centers", value: "diagnostic-centers" },
    { label: "Emergency Care", value: "emergency-care" },
  ],
  hostels: [
    { label: "Boys Hostels", value: "boys-hostels" },
    { label: "Girls Hostels", value: "girls-hostels" },
    { label: "Student Hostels", value: "student-hostels" },
    { label: "PG Rooms", value: "pg-rooms" },
  ],
  overseas: [
    { label: "Study Abroad", value: "study-abroad" },
    { label: "Visa Services", value: "visa-services" },
    { label: "Immigration Consultants", value: "immigration-consultants" },
    { label: "Overseas Jobs", value: "overseas-jobs" },
  ],
  education: [
    { label: "Schools", value: "schools" },
    { label: "Colleges", value: "colleges" },
    { label: "Coaching Centers", value: "coaching-centers" },
    { label: "Skill Training Institutes", value: "skill-training-institutes" },
  ],
};

const subCategoryFiltersMap = {
  schools: ["CBSE", "ICSE", "Private", "Government"],
  colleges: ["Engineering", "Degree", "Autonomous", "Top Placement"],
  "coaching-centers": ["NEET", "JEE", "EAMCET", "Competitive Exams"],
  "skill-training-institutes": [
    "Software Training",
    "Job Training",
    "Short Term",
    "Certification",
  ],

  builders: [
    "Premium Builders in Hyderabad",
    "Residential Builders in Vijayawada",
    "Commercial Builders in Visakhapatnam",
    "Apartment Builders in Guntur",
  ],
  "property-dealers": [
    "Trusted Dealers in Hyderabad",
    "Residential Dealers in Vijayawada",
    "Commercial Dealers in Visakhapatnam",
    "Verified Dealers in Guntur",
  ],
  "apartment-developers": [
    "Premium Apartments in Hyderabad",
    "Gated Community Developers",
    "Luxury Apartment Projects",
    "Affordable Apartment Developers",
  ],
  "plot-sellers": [
    "Open Plots in Hyderabad",
    "Residential Plots in Vijayawada",
    "Affordable Plots in Guntur",
    "Verified Plot Sellers",
  ],
  "luxury-villas": [
    "Luxury Villas in Hyderabad",
    "Premium Villas in Vijayawada",
    "Gated Villas in Visakhapatnam",
    "Ready to Move Villas",
  ],

  hospitals: [
    "Multi Speciality Hospitals",
    "24/7 Hospitals",
    "Emergency Hospitals",
    "Top Rated Private Hospitals",
  ],
  doctors: [
    "Specialist Doctors",
    "General Physicians",
    "Verified Doctors",
    "Top Rated Doctors",
  ],
  "diagnostic-centers": [
    "Labs",
    "Scans",
    "Blood Tests",
    "Verified Diagnostic Centers",
  ],
  "emergency-care": [
    "24/7 Emergency Care",
    "Critical Care",
    "Ambulance Services",
    "Verified Emergency Centers",
  ],

  "boys-hostels": ["Near College", "Affordable", "AC Rooms", "Verified"],
  "girls-hostels": ["Safe", "Near College", "AC Rooms", "Verified"],
  "student-hostels": ["Students", "Shared Rooms", "Affordable", "Popular"],
  "pg-rooms": ["PG", "Private Rooms", "AC Rooms", "Verified"],

  "study-abroad": ["Admissions", "Visa Help", "Popular", "Verified"],
  "visa-services": ["Student Visa", "Tourist Visa", "Work Visa", "Verified"],
  "immigration-consultants": [
    "Canada PR",
    "Migration",
    "Verified",
    "Top Rated",
  ],
  "overseas-jobs": ["Jobs", "Work Permit", "Popular", "Verified"],
};

const stopWords = new Set([
  "in",
  "and",
  "the",
  "for",
  "with",
  "of",
  "to",
  "all",
  "top",
  "rated",
  "verified",
]);

function safeParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function normalizeForMatch(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getMeaningfulTokens(value) {
  return normalizeForMatch(value)
    .split(" ")
    .filter((token) => token && token.length > 2 && !stopWords.has(token));
}

function titleCase(value) {
  return String(value || "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function collectLocationValues(source) {
  if (!source) return [];

  const values = [
    source.state,
    source.city,
    source.location,
    source.area,
    source.region,
    source.place,
    source.address,
    source.district,
    source.town,
    source.village,
    source.locality,
    source.selectedState,
    ...(Array.isArray(source.selectedCities) ? source.selectedCities : []),
    ...(Array.isArray(source.locations) ? source.locations : []),
    ...(Array.isArray(source.cities) ? source.cities : []),
    ...(Array.isArray(source.states) ? source.states : []),
    ...(Array.isArray(source.serviceAreas) ? source.serviceAreas : []),
  ];

  return values
    .filter(Boolean)
    .flatMap((value) =>
      String(value)
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)
    );
}

function buildSearchableValues(item, detail) {
  return [
    item?.title,
    item?.slug,
    item?.parentSlug,
    ...(item?.tags || []),
    detail?.title,
    detail?.name,
    detail?.subtitle,
    detail?.category,
    detail?.subCategory,
    detail?.description,
    detail?.type,
    detail?.location,
    detail?.city,
    detail?.state,
    ...(detail?.tags || []),
    ...(detail?.features || []),
    ...(detail?.keywords || []),
    ...(detail?.searchTags || []),
    ...(detail?.categories || []),
    ...(detail?.services || []),
    ...(detail?.specialties || []),
    ...(detail?.propertyTypes || []),
    ...(detail?.previewData || []).flatMap((row) => Object.values(row || {})),
    ...(detail?.sampleData || []).flatMap((row) => Object.values(row || {})),
    ...(detail?.previewRows || []).flatMap((row) => Object.values(row || {})),
    ...(detail?.demoData || []).flatMap((row) => Object.values(row || {})),
  ]
    .flat()
    .filter(Boolean)
    .map((value) => normalizeForMatch(value));
}

function tagMatchesItem(tag, searchableValues) {
  const normalizedTag = normalizeForMatch(tag);
  if (!normalizedTag) return true;

  if (searchableValues.some((value) => value === normalizedTag)) {
    return true;
  }

  if (
    searchableValues.some(
      (value) =>
        value.includes(normalizedTag) || normalizedTag.includes(value)
    )
  ) {
    return true;
  }

  const tagTokens = getMeaningfulTokens(tag);
  if (!tagTokens.length) return false;

  return searchableValues.some((value) =>
    tagTokens.every((token) => value.includes(token))
  );
}

function getWishlistItems() {
  return safeParse(localStorage.getItem("wishlistItems"), []);
}

function saveWishlistItems(items) {
  localStorage.setItem("wishlistItems", JSON.stringify(items));
  window.dispatchEvent(new Event("wishlistUpdated"));
}

function getLocationOptionsFromItems(items) {
  const stateMap = new Map();

  items.forEach((item) => {
    const detail = detailPageData[item.slug];

    const previewRows = [
      ...(detail?.previewData || []),
      ...(detail?.sampleData || []),
      ...(detail?.previewRows || []),
      ...(detail?.demoData || []),
    ];

    const possibleSources = [item, detail, ...previewRows];

    possibleSources.forEach((source) => {
      const rawStateValues = [
        source?.state,
        ...(Array.isArray(source?.states) ? source.states : []),
      ]
        .flat()
        .filter(Boolean);

      const rawCityValues = [
        source?.city,
        source?.location,
        source?.area,
        source?.district,
        source?.town,
        source?.village,
        source?.locality,
        ...(Array.isArray(source?.cities) ? source.cities : []),
        ...(Array.isArray(source?.locations) ? source.locations : []),
        ...(Array.isArray(source?.serviceAreas) ? source.serviceAreas : []),
      ]
        .flat()
        .filter(Boolean);

      rawStateValues.forEach((stateValue) => {
        String(stateValue)
          .split(",")
          .map((part) => part.trim())
          .filter(Boolean)
          .forEach((stateName) => {
            const normalizedState = normalizeText(stateName);
            if (!normalizedState) return;

            if (!stateMap.has(normalizedState)) {
              stateMap.set(normalizedState, {
                label: titleCase(stateName),
                cities: new Map(),
              });
            }

            rawCityValues.forEach((cityValue) => {
              String(cityValue)
                .split(",")
                .map((part) => part.trim())
                .filter(Boolean)
                .forEach((cityName) => {
                  const normalizedCity = normalizeText(cityName);
                  if (!normalizedCity) return;

                  stateMap
                    .get(normalizedState)
                    .cities.set(normalizedCity, titleCase(cityName));
                });
            });
          });
      });
    });
  });

  return Array.from(stateMap.entries())
    .map(([stateKey, stateData]) => ({
      value: stateKey,
      label: stateData.label,
      cities: Array.from(stateData.cities.entries())
        .map(([cityKey, cityLabel]) => ({
          value: cityKey,
          label: cityLabel,
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

function deriveLocationFromStorage(locationOptions) {
  const rawSelectedState = localStorage.getItem("selectedState") || "";
  const rawSelectedCities = safeParse(localStorage.getItem("selectedCities"), []);
  const rawSelectedLocations = safeParse(
    localStorage.getItem("selectedLocations"),
    []
  );

  let nextState = rawSelectedState || "";
  let nextCities = Array.isArray(rawSelectedCities) ? rawSelectedCities : [];
  const selectedLocations = Array.isArray(rawSelectedLocations)
    ? rawSelectedLocations
    : [];

  if (!nextState && selectedLocations.length > 0) {
    const matchedState = locationOptions.find((stateOption) => {
      return selectedLocations.some((selectedLocation) => {
        const locationText = normalizeText(selectedLocation);

        if (normalizeText(stateOption.label) === locationText) {
          return true;
        }

        return stateOption.cities.some(
          (city) => normalizeText(city.label) === locationText
        );
      });
    });

    if (matchedState) {
      nextState = matchedState.label;

      const matchedCities = matchedState.cities
        .filter((city) =>
          selectedLocations.some(
            (selectedLocation) =>
              normalizeText(selectedLocation) === normalizeText(city.label)
          )
        )
        .map((city) => city.label);

      nextCities = matchedCities;
    }
  }

  if (nextState) {
    const matchedState = locationOptions.find(
      (stateOption) => normalizeText(stateOption.label) === normalizeText(nextState)
    );

    if (matchedState) {
      nextState = matchedState.label;
      nextCities = nextCities.filter((city) =>
        matchedState.cities.some(
          (stateCity) => normalizeText(stateCity.label) === normalizeText(city)
        )
      );
    } else {
      nextState = "";
      nextCities = [];
    }
  }

  return {
    selectedState: nextState,
    selectedCities: nextCities,
    selectedLocations,
  };
}

function itemMatchesLocation(item, detail, selectedState, selectedCities) {
  if (!selectedState) return true;

  const itemValues = collectLocationValues(item);
  const detailValues = collectLocationValues(detail);

  const previewRows = [
    ...(detail?.previewData || []),
    ...(detail?.sampleData || []),
    ...(detail?.previewRows || []),
    ...(detail?.demoData || []),
  ];

  const rowValues = previewRows.flatMap((row) => collectLocationValues(row));

  const allValues = [...itemValues, ...detailValues, ...rowValues].map(
    normalizeText
  );

  if (allValues.length === 0) return true;

  const normalizedState = normalizeText(selectedState);
  const stateMatched = allValues.some((value) => value.includes(normalizedState));

  if (!stateMatched) return false;

  if (!selectedCities.length) return true;

  return selectedCities.some((city) => {
    const normalizedCity = normalizeText(city);
    return allValues.some((value) => value.includes(normalizedCity));
  });
}

export default function CategoryPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );

  const selectedSub = searchParams.get("sub") || "";
  const selectedTagParams = useMemo(
    () => searchParams.getAll("tag"),
    [location.search]
  );

  const [selectedTags, setSelectedTags] = useState(selectedTagParams);
  const [sortBy, setSortBy] = useState("Recommended");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [priceLimit, setPriceLimit] = useState(50000);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [wishlistIds, setWishlistIds] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCities, setSelectedCities] = useState([]);

  const sortMenuRef = useRef(null);

  const categoryName = categorySlugMap[slug];

  const categoryGroup = showcaseGroups.find(
    (group) => group.category === categoryName
  );

  const radioCategories = categoryRadioMap[slug] || [];
  const activeSubFilters = selectedSub
    ? subCategoryFiltersMap[selectedSub] || []
    : [];

  const allItems = useMemo(() => {
    if (!categoryGroup) return [];
    return [
      ...(categoryGroup.recommendedItems || []),
      ...(categoryGroup.trendingItems || []),
    ].filter((item) => detailPageData[item.slug]);
  }, [categoryGroup]);

  const locationOptions = useMemo(() => {
    return getLocationOptionsFromItems(allItems);
  }, [allItems]);

  const activeStateOption = useMemo(() => {
    return locationOptions.find(
      (option) => normalizeText(option.label) === normalizeText(selectedState)
    );
  }, [locationOptions, selectedState]);

  const availableCitiesForSelectedState = activeStateOption?.cities || [];

  useEffect(() => {
    setSelectedTags(selectedTagParams);
  }, [selectedTagParams]);

  useEffect(() => {
    const syncWishlist = () => {
      const items = getWishlistItems();
      const ids = Array.isArray(items)
        ? items.map((item) => item?.id || item?.slug).filter(Boolean)
        : [];
      setWishlistIds(ids);
    };

    syncWishlist();

    window.addEventListener("wishlistUpdated", syncWishlist);
    window.addEventListener("storage", syncWishlist);

    return () => {
      window.removeEventListener("wishlistUpdated", syncWishlist);
      window.removeEventListener("storage", syncWishlist);
    };
  }, []);

  useEffect(() => {
    if (!showMobileFilters) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showMobileFilters]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(event.target)) {
        setShowSortMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const syncLocation = () => {
      const locationData = deriveLocationFromStorage(locationOptions);
      setSelectedState(locationData.selectedState);
      setSelectedCities(locationData.selectedCities);
    };

    syncLocation();

    window.addEventListener("locationUpdated", syncLocation);
    window.addEventListener("locationFilterChanged", syncLocation);
    window.addEventListener("storage", syncLocation);

    return () => {
      window.removeEventListener("locationUpdated", syncLocation);
      window.removeEventListener("locationFilterChanged", syncLocation);
      window.removeEventListener("storage", syncLocation);
    };
  }, [locationOptions]);

  const persistLocation = (nextState, nextCities) => {
    const nextLocations = nextState ? [nextState, ...nextCities] : [];

    localStorage.setItem("selectedState", nextState);
    localStorage.setItem("selectedCities", JSON.stringify(nextCities));
    localStorage.setItem("selectedLocations", JSON.stringify(nextLocations));

    setSelectedState(nextState);
    setSelectedCities(nextCities);

    window.dispatchEvent(new Event("locationUpdated"));
    window.dispatchEvent(new Event("locationFilterChanged"));
  };

  const handleStateSelect = (stateLabel) => {
    if (normalizeText(selectedState) === normalizeText(stateLabel)) {
      persistLocation("", []);
      return;
    }

    persistLocation(stateLabel, []);
  };

  const handleCityToggle = (cityLabel) => {
    const alreadySelected = selectedCities.some(
      (city) => normalizeText(city) === normalizeText(cityLabel)
    );

    const nextCities = alreadySelected
      ? selectedCities.filter(
          (city) => normalizeText(city) !== normalizeText(cityLabel)
        )
      : [...selectedCities, cityLabel];

    persistLocation(selectedState, nextCities);
  };

  const clearLocationFilter = () => {
    persistLocation("", []);
  };

  if (!categoryGroup) {
    return (
      <section className="bg-white py-6 sm:py-8 lg:py-10">
        <div className="mx-auto max-w-[1760px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-[#1f2937] sm:text-2xl">
              Category not found
            </h2>
            <p className="mt-2 text-sm text-slate-500 sm:text-[15px]">
              The selected category is not available right now.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const selectedSubLabel =
    radioCategories.find((item) => item.value === selectedSub)?.label || "";

  const updateQueryParams = ({ sub = selectedSub, tags = selectedTags }) => {
    const params = new URLSearchParams();

    if (sub) {
      params.set("sub", sub);
    }

    tags.forEach((tag) => {
      params.append("tag", tag);
    });

    const queryString = params.toString();
    navigate(`/category/${slug}${queryString ? `?${queryString}` : ""}`);
  };

  const filteredItems = useMemo(() => {
    let items = allItems.filter((item) => {
      const detail = detailPageData[item.slug];
      const price = Number(detail?.price || 0);

      const searchableValues = buildSearchableValues(item, detail);
      const selectedSubValue = normalizeForMatch(selectedSub);

      const belongsToSelectedSub =
        !selectedSub ||
        searchableValues.some(
          (value) =>
            value === selectedSubValue ||
            value.includes(selectedSubValue) ||
            selectedSubValue.includes(value)
        );

      const tagMatch =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => tagMatchesItem(tag, searchableValues));

      const priceMatch = price <= priceLimit;

      const locationMatch = itemMatchesLocation(
        item,
        detail,
        selectedState,
        selectedCities
      );

      return belongsToSelectedSub && tagMatch && priceMatch && locationMatch;
    });

    if (sortBy === "Price: Low to High") {
      items = [...items].sort(
        (a, b) =>
          Number(detailPageData[a.slug]?.price || 0) -
          Number(detailPageData[b.slug]?.price || 0)
      );
    }

    if (sortBy === "Price: High to Low") {
      items = [...items].sort(
        (a, b) =>
          Number(detailPageData[b.slug]?.price || 0) -
          Number(detailPageData[a.slug]?.price || 0)
      );
    }

    if (sortBy === "Newest First") {
      items = [...items].reverse();
    }

    return items;
  }, [
    allItems,
    selectedSub,
    selectedTags,
    sortBy,
    priceLimit,
    selectedState,
    selectedCities,
  ]);

  const handleSubCategoryChange = (subValue) => {
    setSelectedTags([]);
    setPriceLimit(50000);
    updateQueryParams({ sub: subValue, tags: [] });
    setShowMobileFilters(false);
  };

  const toggleTag = (tag) => {
    const updatedTags = selectedTags.includes(tag)
      ? selectedTags.filter((item) => item !== tag)
      : [...selectedTags, tag];

    setSelectedTags(updatedTags);
    updateQueryParams({ sub: selectedSub, tags: updatedTags });
  };

  const clearAllFilters = () => {
    setSelectedTags([]);
    setPriceLimit(50000);
    clearLocationFilter();
    navigate(`/category/${slug}`);
    setShowMobileFilters(false);
  };

  const toggleWishlist = (item, detail) => {
    const currentWishlist = getWishlistItems();
    const itemId = item.slug;
    const exists = currentWishlist.some(
      (wishlistItem) => (wishlistItem?.id || wishlistItem?.slug) === itemId
    );

    if (exists) {
      const updated = currentWishlist.filter(
        (wishlistItem) => (wishlistItem?.id || wishlistItem?.slug) !== itemId
      );
      saveWishlistItems(updated);
      return;
    }

    const newItem = {
      id: item.slug,
      slug: item.slug,
      title: detail?.title || item.title,
      image: detail?.heroImage || item.image || "",
      price: detail?.price || 0,
      oldPrice: detail?.oldPrice || 0,
      category: categoryGroup.category,
    };

    saveWishlistItems([...currentWishlist, newItem]);
  };

  const FilterSidebar = () => (
    <div className="bg-white">
      <div className="border-b border-slate-200 px-4 py-5 sm:px-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="text-[13px] font-bold uppercase tracking-wide text-[#282c3f] sm:text-[14px]">
            Categories
          </h4>

          {selectedSub && (
            <button
              type="button"
              onClick={() => {
                setSelectedTags([]);
                setPriceLimit(50000);
                navigate(`/category/${slug}`);
              }}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#ff3f6c]"
            >
              <ArrowLeft size={14} />
              Back
            </button>
          )}
        </div>

        <div className="space-y-3">
          {radioCategories.map((sub) => (
            <label
              key={sub.value}
              className="flex cursor-pointer items-start gap-3 rounded-lg px-1 py-1.5 text-[14px] text-[#282c3f] transition hover:bg-slate-50"
            >
              <input
                type="radio"
                name="subcategory"
                checked={selectedSub === sub.value}
                onChange={() => handleSubCategoryChange(sub.value)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#ff3f6c]"
              />
              <span className="leading-5">{sub.label}</span>
            </label>
          ))}
        </div>
      </div>

      {selectedSub && activeSubFilters.length > 0 && (
        <div className="border-b border-slate-200 px-4 py-5 sm:px-5">
          <h4 className="mb-4 text-[13px] font-bold uppercase tracking-wide text-[#282c3f] sm:text-[14px]">
            {selectedSubLabel} Filters
          </h4>

          <div className="space-y-3">
            {activeSubFilters.map((tag) => (
              <label
                key={tag}
                className="flex cursor-pointer items-start gap-3 text-[14px] text-[#282c3f]"
              >
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag)}
                  onChange={() => toggleTag(tag)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#ff3f6c]"
                />
                <span className="leading-5">{tag}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedTags([]);
              updateQueryParams({ sub: selectedSub, tags: [] });
            }}
            className="mt-4 text-sm font-semibold text-[#ff3f6c]"
          >
            Clear filter tags
          </button>
        </div>
      )}

      <div className="border-b border-slate-200 px-4 py-5 sm:px-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="text-[13px] font-bold uppercase tracking-wide text-[#282c3f] sm:text-[14px]">
            Location
          </h4>

          {(selectedState || selectedCities.length > 0) && (
            <button
              type="button"
              onClick={clearLocationFilter}
              className="text-sm font-semibold text-[#ff3f6c]"
            >
              Clear
            </button>
          )}
        </div>

        <div className="rounded-xl bg-slate-50 px-3 py-3">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-slate-800">
            <MapPin size={15} className="text-[#ff3f6c]" />
            <span>{selectedState || "All Locations"}</span>
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            {selectedState ? (
              selectedCities.length ? (
                selectedCities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-slate-700"
                  >
                    {city}
                  </span>
                ))
              ) : (
                <span className="text-[12px] text-slate-600">
                  All cities in {selectedState}
                </span>
              )
            ) : (
              <span className="text-[12px] text-slate-600">
                Select state and city below
              </span>
            )}
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-wide text-slate-500">
            Select State
          </p>

          <div className="flex flex-wrap gap-2">
            {locationOptions.length > 0 ? (
              locationOptions.map((stateOption) => {
                const isActive =
                  normalizeText(selectedState) ===
                  normalizeText(stateOption.label);

                return (
                  <button
                    key={stateOption.value}
                    type="button"
                    onClick={() => handleStateSelect(stateOption.label)}
                    className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition ${
                      isActive
                        ? "border-[#ff3f6c] bg-pink-50 text-[#ff3f6c]"
                        : "border-slate-300 bg-white text-slate-700 hover:border-[#ff3f6c]"
                    }`}
                  >
                    {stateOption.label}
                  </button>
                );
              })
            ) : (
              <span className="text-[12px] text-slate-500">
                No state data available
              </span>
            )}
          </div>
        </div>

        {selectedState && (
          <div className="mt-5">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-wide text-slate-500">
              Select Cities
            </p>

            <div className="space-y-3">
              {availableCitiesForSelectedState.length > 0 ? (
                availableCitiesForSelectedState.map((city) => (
                  <label
                    key={city.value}
                    className="flex cursor-pointer items-start gap-3 text-[14px] text-[#282c3f]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCities.some(
                        (selectedCity) =>
                          normalizeText(selectedCity) === normalizeText(city.label)
                      )}
                      onChange={() => handleCityToggle(city.label)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#ff3f6c]"
                    />
                    <span className="leading-5">{city.label}</span>
                  </label>
                ))
              ) : (
                <span className="text-[12px] text-slate-500">
                  No cities available for this state
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-5 sm:px-5">
        <h4 className="mb-4 text-[13px] font-bold uppercase tracking-wide text-[#282c3f] sm:text-[14px]">
          Price
        </h4>

        <input
          type="range"
          min="0"
          max="100000"
          step="500"
          value={priceLimit}
          onChange={(e) => setPriceLimit(Number(e.target.value))}
          className="w-full accent-[#ff3f6c]"
        />

        <p className="mt-3 text-[14px] font-medium text-[#282c3f]">
          ₹0 to ₹{priceLimit.toLocaleString()}
        </p>

        <button
          type="button"
          onClick={clearAllFilters}
          className="mt-4 text-sm font-semibold text-[#ff3f6c]"
        >
          Clear all
        </button>
      </div>
    </div>
  );

  return (
    <section className="bg-white py-4 sm:py-5 lg:py-6">
      <div className="mx-auto max-w-[1760px] px-3 sm:px-4 md:px-5 lg:px-5 xl:px-6 2xl:px-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-[12px] text-slate-500 sm:text-[13px]">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="transition hover:text-[#ff3f6c]"
          >
            Home
          </button>

          <ChevronRight size={14} className="text-slate-400" />

          <button
            type="button"
            onClick={() => navigate(`/category/${slug}`)}
            className="font-medium text-[#282c3f] transition hover:text-[#ff3f6c]"
          >
            {categoryGroup.category}
          </button>

          {selectedSub && (
            <>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="font-medium capitalize text-[#ff3f6c]">
                {selectedSubLabel}
              </span>
            </>
          )}
        </div>

        <div className="mb-2 flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-[12px] font-semibold text-slate-700">
            <MapPin size={14} className="text-[#ff3f6c]" />
            {selectedState
              ? selectedCities.length
                ? `${selectedState} | ${selectedCities.join(", ")}`
                : `${selectedState} | All Cities`
              : "All Locations"}
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
          <h1 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[20px] font-bold leading-tight text-[#282c3f] sm:text-[24px] lg:text-[28px]">
            <span>{selectedSub ? selectedSubLabel : categoryGroup.category}</span>
            <span className="font-normal text-slate-500">
              {filteredItems.length} items
            </span>
          </h1>

          <div
            className="relative flex shrink-0 items-center gap-2"
            ref={sortMenuRef}
          >
            <button
              type="button"
              onClick={() => setShowMobileFilters(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#282c3f] transition hover:border-[#ff3f6c] hover:text-[#ff3f6c] lg:hidden"
              aria-label="Open filters"
              title="Filters"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M7 12h10" />
                <path d="M10 18h4" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setShowSortMenu((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#282c3f] transition hover:border-[#ff3f6c] hover:text-[#ff3f6c] sm:h-10 sm:w-10"
              aria-label="Sort products"
              title={sortBy}
            >
              <ArrowUpDown size={16} />
            </button>

            {showSortMenu && (
              <div className="absolute right-0 top-11 z-30 w-[190px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                <div className="border-b border-slate-100 px-3 py-2 text-[12px] font-semibold uppercase tracking-wide text-slate-500">
                  Sort
                </div>

                <div className="py-1">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setSortBy(option);
                        setShowSortMenu(false);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-left text-[13px] transition ${
                        sortBy === option
                          ? "bg-pink-50 font-semibold text-[#ff3f6c]"
                          : "text-[#282c3f] hover:bg-slate-50"
                      }`}
                    >
                      <span>{option}</span>
                      {sortBy === option && <span>•</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-6 xl:gap-8">
          <aside className="hidden lg:block lg:w-[260px] lg:shrink-0 xl:w-[280px]">
            <div className="sticky top-24 overflow-hidden rounded-xl border border-slate-200">
              <FilterSidebar />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            {filteredItems.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-[15px] text-slate-500">
                  No datasets available for this filter and location.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-9 lg:grid-cols-4 xl:grid-cols-5 lg:gap-x-5 lg:gap-y-10">
                {filteredItems.map((item, index) => {
                  const detail = detailPageData[item.slug];
                  const price = Number(detail?.price || 0);
                  const oldPrice = Number(detail?.oldPrice || price + 200);
                  const discount =
                    oldPrice > price
                      ? Math.round(((oldPrice - price) / oldPrice) * 100)
                      : 0;

                  const isWishlisted = wishlistIds.includes(item.slug);

                  return (
                    <div key={item.slug} className="group min-w-0">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#f3f4f6]">
                        <Link
                          to={`/dataset/${item.slug}`}
                          className="block h-full w-full"
                        >
                          <img
                            src={detail?.heroImage || item.image}
                            alt={item.title}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                          />
                        </Link>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleWishlist(item, detail);
                          }}
                          className="absolute right-2 top-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105"
                          aria-label={
                            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                          }
                        >
                          <Heart
                            size={17}
                            strokeWidth={2}
                            className={
                              isWishlisted
                                ? "fill-[#ff3f6c] text-[#ff3f6c]"
                                : "text-slate-700"
                            }
                          />
                        </button>

                        {index % 4 === 0 && (
                          <span className="absolute left-2 top-2 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 shadow-sm">
                            AD
                          </span>
                        )}
                      </div>

                      <div className="pt-3">
                        <h3 className="truncate text-[15px] font-bold leading-none text-[#282c3f] sm:text-[15px] lg:text-[16px]">
                          {selectedSub ? selectedSubLabel : categoryGroup.category}
                        </h3>

                        <p className="mt-2 truncate text-[13px] leading-none text-slate-700 sm:text-[13px] lg:text-[14px]">
                          {item.title}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="text-[15px] font-bold text-[#111827] sm:text-[16px]">
                            Rs. {price}
                          </span>

                          <span className="text-[12px] text-slate-400 line-through sm:text-[13px]">
                            Rs. {oldPrice}
                          </span>

                          {discount > 0 && (
                            <span className="text-[12px] font-medium text-[#f97316]">
                              ({discount}% OFF)
                            </span>
                          )}
                        </div>

                        <p className="mt-2 truncate text-[12px] text-slate-500">
                          Explore complete dataset details and preview access
                        </p>

                        <Link
                          to={`/dataset/${item.slug}`}
                          className="mt-4 inline-flex h-[42px] w-full items-center justify-center rounded-lg border border-slate-300 bg-white text-[12px] font-semibold uppercase tracking-wide text-[#282c3f] transition hover:border-slate-400"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {showMobileFilters && (
          <div className="fixed inset-0 z-50 bg-black/40 lg:hidden">
            <button
              type="button"
              aria-label="Close filters overlay"
              onClick={() => setShowMobileFilters(false)}
              className="absolute inset-0 h-full w-full"
            />

            <div className="absolute left-0 top-0 h-full w-[88%] max-w-[340px] overflow-y-auto bg-white shadow-xl sm:max-w-[360px]">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4">
                <h3 className="text-[16px] font-bold text-[#282c3f]">
                  Filters
                </h3>

                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setShowMobileFilters(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#ff3f6c]"
                >
                  <X size={18} />
                </button>
              </div>

              <FilterSidebar />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}



// import {
//   Link,
//   useNavigate,
//   useParams,
//   useSearchParams,
// } from "react-router-dom";
// import { useEffect, useMemo, useRef, useState } from "react";
// import {
//   getDatasetBySlug,
//   getDatasetsForCategory,
// } from "../api/datasetsApi";
// import {
//   ChevronRight,
//   X,
//   ArrowUpDown,
//   MapPin,
//   Heart,
//   ArrowLeft,
// } from "lucide-react";

// const categorySlugMap = {
//   "real-estate": "Real Estate",
//   hostels: "Hostels",
//   hospitals: "Hospitals",
//   overseas: "Overseas",
//   education: "Education Institutes",
// };

// const sortOptions = [
//   "Recommended",
//   "Newest First",
//   "Price: Low to High",
//   "Price: High to Low",
// ];

// const categoryRadioMap = {
//   "real-estate": [
//     { label: "Builders", value: "builders" },
//     { label: "Property Dealers", value: "property-dealers" },
//     { label: "Apartment Developers", value: "apartment-developers" },
//     { label: "Plot Sellers", value: "plot-sellers" },
//     { label: "Luxury Villas", value: "luxury-villas" },
//   ],
//   hospitals: [
//     { label: "Hospitals", value: "hospitals" },
//     { label: "Doctors", value: "doctors" },
//     { label: "Diagnostic Centers", value: "diagnostic-centers" },
//     { label: "Emergency Care", value: "emergency-care" },
//   ],
//   hostels: [
//     { label: "Boys Hostels", value: "boys-hostels" },
//     { label: "Girls Hostels", value: "girls-hostels" },
//     { label: "Student Hostels", value: "student-hostels" },
//     { label: "PG Rooms", value: "pg-rooms" },
//   ],
//   overseas: [
//     { label: "Study Abroad", value: "study-abroad" },
//     { label: "Visa Services", value: "visa-services" },
//     { label: "Immigration Consultants", value: "immigration-consultants" },
//     { label: "Overseas Jobs", value: "overseas-jobs" },
//   ],
//   education: [
//     { label: "Schools", value: "schools" },
//     { label: "Colleges", value: "colleges" },
//     { label: "Coaching Centers", value: "coaching-centers" },
//     { label: "Skill Training Institutes", value: "skill-training-institutes" },
//   ],
// };

// const subCategoryFiltersMap = {
//   schools: ["CBSE", "ICSE", "Private", "Government"],
//   colleges: ["Engineering", "Degree", "Autonomous", "Top Placement"],
//   "coaching-centers": ["NEET", "JEE", "EAMCET", "Competitive Exams"],
//   "skill-training-institutes": [
//     "Software Training",
//     "Job Training",
//     "Short Term",
//     "Certification",
//   ],
//   builders: [
//     "Premium Builders in Hyderabad",
//     "Residential Builders in Vijayawada",
//     "Commercial Builders in Visakhapatnam",
//     "Apartment Builders in Guntur",
//   ],
//   "property-dealers": [
//     "Trusted Dealers in Hyderabad",
//     "Residential Dealers in Vijayawada",
//     "Commercial Dealers in Visakhapatnam",
//     "Verified Dealers in Guntur",
//   ],
//   "apartment-developers": [
//     "Premium Apartments in Hyderabad",
//     "Gated Community Developers",
//     "Luxury Apartment Projects",
//     "Affordable Apartment Developers",
//   ],
//   "plot-sellers": [
//     "Open Plots in Hyderabad",
//     "Residential Plots in Vijayawada",
//     "Affordable Plots in Guntur",
//     "Verified Plot Sellers",
//   ],
//   "luxury-villas": [
//     "Luxury Villas in Hyderabad",
//     "Premium Villas in Vijayawada",
//     "Gated Villas in Visakhapatnam",
//     "Ready to Move Villas",
//   ],
//   hospitals: [
//     "Multi Speciality Hospitals",
//     "24/7 Hospitals",
//     "Emergency Hospitals",
//     "Top Rated Private Hospitals",
//   ],
//   doctors: [
//     "Specialist Doctors",
//     "General Physicians",
//     "Verified Doctors",
//     "Top Rated Doctors",
//   ],
//   "diagnostic-centers": [
//     "Labs",
//     "Scans",
//     "Blood Tests",
//     "Verified Diagnostic Centers",
//   ],
//   "emergency-care": [
//     "24/7 Emergency Care",
//     "Critical Care",
//     "Ambulance Services",
//     "Verified Emergency Centers",
//   ],
//   "boys-hostels": ["Near College", "Affordable", "AC Rooms", "Verified"],
//   "girls-hostels": ["Safe", "Near College", "AC Rooms", "Verified"],
//   "student-hostels": ["Students", "Shared Rooms", "Affordable", "Popular"],
//   "pg-rooms": ["PG", "Private Rooms", "AC Rooms", "Verified"],
//   "study-abroad": ["Admissions", "Visa Help", "Popular", "Verified"],
//   "visa-services": ["Student Visa", "Tourist Visa", "Work Visa", "Verified"],
//   "immigration-consultants": [
//     "Canada PR",
//     "Migration",
//     "Verified",
//     "Top Rated",
//   ],
//   "overseas-jobs": ["Jobs", "Work Permit", "Popular", "Verified"],
// };

// const stopWords = new Set([
//   "in",
//   "and",
//   "the",
//   "for",
//   "with",
//   "of",
//   "to",
//   "all",
//   "top",
//   "rated",
//   "verified",
// ]);

// function safeParse(value, fallback) {
//   try {
//     return JSON.parse(value);
//   } catch {
//     return fallback;
//   }
// }

// function normalizeText(value) {
//   return String(value || "").trim().toLowerCase();
// }

// function normalizeForMatch(value) {
//   return String(value || "")
//     .toLowerCase()
//     .replace(/[^a-z0-9\s]/g, " ")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// function getMeaningfulTokens(value) {
//   return normalizeForMatch(value)
//     .split(" ")
//     .filter((token) => token && token.length > 2 && !stopWords.has(token));
// }

// function getSavedLocationData() {
//   const selectedState = localStorage.getItem("selectedState") || "";
//   const selectedCities = safeParse(localStorage.getItem("selectedCities"), []);
//   const selectedLocations = safeParse(
//     localStorage.getItem("selectedLocations"),
//     []
//   );

//   return {
//     selectedState,
//     selectedCities: Array.isArray(selectedCities) ? selectedCities : [],
//     selectedLocations: Array.isArray(selectedLocations) ? selectedLocations : [],
//   };
// }

// function collectLocationValues(source) {
//   if (!source) return [];

//   const values = [
//     source.state,
//     source.city,
//     source.location,
//     source.area,
//     source.region,
//     source.place,
//     source.address,
//     source.district,
//     source.town,
//     source.village,
//     source.locality,
//     source.selectedState,
//     ...(Array.isArray(source.selectedCities) ? source.selectedCities : []),
//     ...(Array.isArray(source.locations) ? source.locations : []),
//     ...(Array.isArray(source.cities) ? source.cities : []),
//     ...(Array.isArray(source.states) ? source.states : []),
//     ...(Array.isArray(source.serviceAreas) ? source.serviceAreas : []),
//   ];

//   return values
//     .filter(Boolean)
//     .flatMap((value) =>
//       String(value)
//         .split(",")
//         .map((part) => part.trim())
//         .filter(Boolean)
//     );
// }

// function itemMatchesLocation(item, detail, selectedState, selectedCities) {
//   if (!selectedState) return true;

//   const itemValues = collectLocationValues(item);
//   const detailValues = collectLocationValues(detail);

//   const previewRows = [
//     ...(detail?.previewData || []),
//     ...(detail?.sampleData || []),
//     ...(detail?.previewRows || []),
//     ...(detail?.demoData || []),
//   ];

//   const rowValues = previewRows.flatMap((row) => collectLocationValues(row));

//   const allValues = [...itemValues, ...detailValues, ...rowValues].map(
//     normalizeText
//   );

//   if (allValues.length === 0) return true;

//   const normalizedState = normalizeText(selectedState);

//   const stateMatched = allValues.some((value) => value.includes(normalizedState));

//   if (!stateMatched) return false;

//   if (!selectedCities.length) return true;

//   return selectedCities.some((city) => {
//     const normalizedCity = normalizeText(city);
//     return allValues.some((value) => value.includes(normalizedCity));
//   });
// }

// function buildSearchableValues(item, detail) {
//   return [
//     item?.title,
//     item?.slug,
//     item?.parentSlug,
//     ...(item?.tags || []),
//     detail?.title,
//     detail?.name,
//     detail?.subtitle,
//     detail?.category,
//     detail?.subCategory,
//     detail?.description,
//     detail?.type,
//     detail?.location,
//     detail?.city,
//     detail?.state,
//     ...(detail?.tags || []),
//     ...(detail?.features || []),
//     ...(detail?.keywords || []),
//     ...(detail?.searchTags || []),
//     ...(detail?.categories || []),
//     ...(detail?.services || []),
//     ...(detail?.specialties || []),
//     ...(detail?.propertyTypes || []),
//     ...(detail?.previewData || []).flatMap((row) => Object.values(row || {})),
//     ...(detail?.sampleData || []).flatMap((row) => Object.values(row || {})),
//     ...(detail?.previewRows || []).flatMap((row) => Object.values(row || {})),
//     ...(detail?.demoData || []).flatMap((row) => Object.values(row || {})),
//   ]
//     .flat()
//     .filter(Boolean)
//     .map((value) => normalizeForMatch(value));
// }

// function tagMatchesItem(tag, searchableValues) {
//   const normalizedTag = normalizeForMatch(tag);
//   if (!normalizedTag) return true;

//   if (searchableValues.some((value) => value === normalizedTag)) {
//     return true;
//   }

//   if (
//     searchableValues.some(
//       (value) =>
//         value.includes(normalizedTag) || normalizedTag.includes(value)
//     )
//   ) {
//     return true;
//   }

//   const tagTokens = getMeaningfulTokens(tag);
//   if (!tagTokens.length) return false;

//   return searchableValues.some((value) =>
//     tagTokens.every((token) => value.includes(token))
//   );
// }

// function getWishlistItems() {
//   return safeParse(localStorage.getItem("wishlistItems"), []);
// }

// function saveWishlistItems(items) {
//   localStorage.setItem("wishlistItems", JSON.stringify(items));
//   window.dispatchEvent(new Event("wishlistUpdated"));
// }

// export default function CategoryPage() {
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();

//   const selectedSub = searchParams.get("sub") || "";
//   const selectedTagParams = useMemo(
//     () => searchParams.getAll("tag"),
//     [searchParams.toString()]
//   );

//   const [selectedTags, setSelectedTags] = useState(selectedTagParams);
//   const [sortBy, setSortBy] = useState("Recommended");
//   const [showMobileFilters, setShowMobileFilters] = useState(false);
//   const [priceLimit, setPriceLimit] = useState(50000);
//   const [showSortMenu, setShowSortMenu] = useState(false);
//   const [wishlistIds, setWishlistIds] = useState([]);
//   const [categoryGroup, setCategoryGroup] = useState(null);
//   const [allItems, setAllItems] = useState([]);
//   const [detailsMap, setDetailsMap] = useState({});
//   const [loading, setLoading] = useState(true);

//   const [selectedState, setSelectedState] = useState(
//     getSavedLocationData().selectedState
//   );
//   const [selectedCities, setSelectedCities] = useState(
//     getSavedLocationData().selectedCities
//   );

//   const sortMenuRef = useRef(null);

//   const categoryName = categorySlugMap[slug];
//   const radioCategories = categoryRadioMap[slug] || [];
//   const activeSubFilters = selectedSub
//     ? subCategoryFiltersMap[selectedSub] || []
//     : [];

//   useEffect(() => {
//     let mounted = true;

//     async function loadCategoryData() {
//       try {
//         setLoading(true);

//         const result = await getDatasetsForCategory(categoryName);

//         if (!result?.categoryGroup) {
//           if (mounted) {
//             setCategoryGroup(null);
//             setAllItems([]);
//             setDetailsMap({});
//           }
//           return;
//         }

//         const items = result.allItems || [];

//         const detailEntries = await Promise.all(
//           items.map(async (item) => {
//             const detail = await getDatasetBySlug(item.slug);
//             return [item.slug, detail];
//           })
//         );

//         const mappedDetails = Object.fromEntries(detailEntries);

//         if (mounted) {
//           setCategoryGroup(result.categoryGroup);
//           setAllItems(items);
//           setDetailsMap(mappedDetails);
//         }
//       } catch (error) {
//         console.error("Failed to load category page data:", error);
//         if (mounted) {
//           setCategoryGroup(null);
//           setAllItems([]);
//           setDetailsMap({});
//         }
//       } finally {
//         if (mounted) {
//           setLoading(false);
//         }
//       }
//     }

//     loadCategoryData();

//     return () => {
//       mounted = false;
//     };
//   }, [categoryName]);

//   useEffect(() => {
//     setSelectedTags(selectedTagParams);
//   }, [selectedTagParams]);

//   useEffect(() => {
//     const syncWishlist = () => {
//       const items = getWishlistItems();
//       const ids = Array.isArray(items)
//         ? items.map((item) => item?.id || item?.slug).filter(Boolean)
//         : [];
//       setWishlistIds(ids);
//     };

//     syncWishlist();

//     window.addEventListener("wishlistUpdated", syncWishlist);
//     window.addEventListener("storage", syncWishlist);

//     return () => {
//       window.removeEventListener("wishlistUpdated", syncWishlist);
//       window.removeEventListener("storage", syncWishlist);
//     };
//   }, []);

//   useEffect(() => {
//     if (!showMobileFilters) {
//       document.body.style.overflow = "";
//       return;
//     }

//     document.body.style.overflow = "hidden";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [showMobileFilters]);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (sortMenuRef.current && !sortMenuRef.current.contains(event.target)) {
//         setShowSortMenu(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   useEffect(() => {
//     const syncLocation = () => {
//       const locationData = getSavedLocationData();
//       setSelectedState(locationData.selectedState);
//       setSelectedCities(locationData.selectedCities);
//     };

//     syncLocation();

//     window.addEventListener("locationUpdated", syncLocation);
//     window.addEventListener("locationFilterChanged", syncLocation);
//     window.addEventListener("storage", syncLocation);

//     return () => {
//       window.removeEventListener("locationUpdated", syncLocation);
//       window.removeEventListener("locationFilterChanged", syncLocation);
//       window.removeEventListener("storage", syncLocation);
//     };
//   }, []);

//   const updateQueryParams = ({ sub = selectedSub, tags = selectedTags }) => {
//     const params = new URLSearchParams();

//     if (sub) {
//       params.set("sub", sub);
//     }

//     tags.forEach((tag) => {
//       params.append("tag", tag);
//     });

//     const queryString = params.toString();
//     navigate(`/category/${slug}${queryString ? `?${queryString}` : ""}`);
//   };

//   const filteredItems = useMemo(() => {
//     let items = allItems.filter((item) => {
//       const detail = detailsMap[item.slug];
//       const price = Number(detail?.price || 0);

//       const searchableValues = buildSearchableValues(item, detail);
//       const selectedSubValue = normalizeForMatch(selectedSub);

//       const belongsToSelectedSub =
//         !selectedSub ||
//         searchableValues.some(
//           (value) =>
//             value === selectedSubValue ||
//             value.includes(selectedSubValue) ||
//             selectedSubValue.includes(value)
//         );

//       const tagMatch =
//         selectedTags.length === 0 ||
//         selectedTags.every((tag) => tagMatchesItem(tag, searchableValues));

//       const priceMatch = price <= priceLimit;

//       const locationMatch = itemMatchesLocation(
//         item,
//         detail,
//         selectedState,
//         selectedCities
//       );

//       return belongsToSelectedSub && tagMatch && priceMatch && locationMatch;
//     });

//     if (sortBy === "Price: Low to High") {
//       items = [...items].sort(
//         (a, b) =>
//           Number(detailsMap[a.slug]?.price || 0) -
//           Number(detailsMap[b.slug]?.price || 0)
//       );
//     }

//     if (sortBy === "Price: High to Low") {
//       items = [...items].sort(
//         (a, b) =>
//           Number(detailsMap[b.slug]?.price || 0) -
//           Number(detailsMap[a.slug]?.price || 0)
//       );
//     }

//     if (sortBy === "Newest First") {
//       items = [...items].reverse();
//     }

//     return items;
//   }, [
//     allItems,
//     detailsMap,
//     selectedSub,
//     selectedTags,
//     sortBy,
//     priceLimit,
//     selectedState,
//     selectedCities,
//   ]);

//   const selectedSubLabel =
//     radioCategories.find((item) => item.value === selectedSub)?.label || "";

//   const handleSubCategoryChange = (subValue) => {
//     setSelectedTags([]);
//     setPriceLimit(50000);
//     updateQueryParams({ sub: subValue, tags: [] });
//     setShowMobileFilters(false);
//   };

//   const toggleTag = (tag) => {
//     const updatedTags = selectedTags.includes(tag)
//       ? selectedTags.filter((item) => item !== tag)
//       : [...selectedTags, tag];

//     setSelectedTags(updatedTags);
//     updateQueryParams({ sub: selectedSub, tags: updatedTags });
//   };

//   const clearAllFilters = () => {
//     setSelectedTags([]);
//     setPriceLimit(50000);
//     navigate(`/category/${slug}`);
//     setShowMobileFilters(false);
//   };

//   const toggleWishlist = (item, detail) => {
//     const currentWishlist = getWishlistItems();
//     const itemId = item.slug;
//     const exists = currentWishlist.some(
//       (wishlistItem) => (wishlistItem?.id || wishlistItem?.slug) === itemId
//     );

//     if (exists) {
//       const updated = currentWishlist.filter(
//         (wishlistItem) => (wishlistItem?.id || wishlistItem?.slug) !== itemId
//       );
//       saveWishlistItems(updated);
//       return;
//     }

//     const newItem = {
//       id: item.slug,
//       slug: item.slug,
//       title: detail?.title || item.title,
//       image: detail?.heroImage || item.image || "",
//       price: detail?.price || 0,
//       oldPrice: detail?.oldPrice || 0,
//       category: categoryGroup?.category || "",
//     };

//     saveWishlistItems([...currentWishlist, newItem]);
//   };

//   const FilterSidebar = () => (
//     <div className="bg-white">
//       <div className="border-b border-slate-200 px-4 py-5 sm:px-5">
//         <div className="mb-4 flex items-center justify-between gap-3">
//           <h4 className="text-[13px] font-bold uppercase tracking-wide text-[#282c3f] sm:text-[14px]">
//             Categories
//           </h4>

//           {selectedSub && (
//             <button
//               type="button"
//               onClick={() => {
//                 setSelectedTags([]);
//                 setPriceLimit(50000);
//                 navigate(`/category/${slug}`);
//               }}
//               className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#ff3f6c]"
//             >
//               <ArrowLeft size={14} />
//               Back
//             </button>
//           )}
//         </div>

//         <div className="space-y-3">
//           {radioCategories.map((sub) => (
//             <label
//               key={sub.value}
//               className="flex cursor-pointer items-start gap-3 rounded-lg px-1 py-1.5 text-[14px] text-[#282c3f] transition hover:bg-slate-50"
//             >
//               <input
//                 type="radio"
//                 name="subcategory"
//                 checked={selectedSub === sub.value}
//                 onChange={() => handleSubCategoryChange(sub.value)}
//                 className="mt-1 h-4 w-4 shrink-0 accent-[#ff3f6c]"
//               />
//               <span className="leading-5">{sub.label}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {selectedSub && activeSubFilters.length > 0 && (
//         <div className="border-b border-slate-200 px-4 py-5 sm:px-5">
//           <h4 className="mb-4 text-[13px] font-bold uppercase tracking-wide text-[#282c3f] sm:text-[14px]">
//             {selectedSubLabel} Filters
//           </h4>

//           <div className="space-y-3">
//             {activeSubFilters.map((tag) => (
//               <label
//                 key={tag}
//                 className="flex cursor-pointer items-start gap-3 text-[14px] text-[#282c3f]"
//               >
//                 <input
//                   type="checkbox"
//                   checked={selectedTags.includes(tag)}
//                   onChange={() => toggleTag(tag)}
//                   className="mt-1 h-4 w-4 shrink-0 accent-[#ff3f6c]"
//                 />
//                 <span className="leading-5">{tag}</span>
//               </label>
//             ))}
//           </div>

//           <button
//             type="button"
//             onClick={() => {
//               setSelectedTags([]);
//               updateQueryParams({ sub: selectedSub, tags: [] });
//             }}
//             className="mt-4 text-sm font-semibold text-[#ff3f6c]"
//           >
//             Clear filter tags
//           </button>
//         </div>
//       )}

//       <div className="border-b border-slate-200 px-4 py-5 sm:px-5">
//         <h4 className="mb-4 text-[13px] font-bold uppercase tracking-wide text-[#282c3f] sm:text-[14px]">
//           Location
//         </h4>

//         <div className="rounded-xl bg-slate-50 px-3 py-3">
//           <div className="flex items-center gap-2 text-[14px] font-semibold text-slate-800">
//             <MapPin size={15} className="text-[#ff3f6c]" />
//             <span>{selectedState || "All Locations"}</span>
//           </div>

//           <div className="mt-2 flex flex-wrap gap-2">
//             {selectedState ? (
//               selectedCities.length ? (
//                 selectedCities.map((city) => (
//                   <span
//                     key={city}
//                     className="rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-slate-700"
//                   >
//                     {city}
//                   </span>
//                 ))
//               ) : (
//                 <span className="text-[12px] text-slate-600">
//                   All cities in {selectedState}
//                 </span>
//               )
//             ) : (
//               <span className="text-[12px] text-slate-600">
//                 No location selected from navbar
//               </span>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="px-4 py-5 sm:px-5">
//         <h4 className="mb-4 text-[13px] font-bold uppercase tracking-wide text-[#282c3f] sm:text-[14px]">
//           Price
//         </h4>

//         <input
//           type="range"
//           min="0"
//           max="100000"
//           step="500"
//           value={priceLimit}
//           onChange={(e) => setPriceLimit(Number(e.target.value))}
//           className="w-full accent-[#ff3f6c]"
//         />

//         <p className="mt-3 text-[14px] font-medium text-[#282c3f]">
//           ₹0 to ₹{priceLimit.toLocaleString()}
//         </p>

//         <button
//           type="button"
//           onClick={clearAllFilters}
//           className="mt-4 text-sm font-semibold text-[#ff3f6c]"
//         >
//           Clear all
//         </button>
//       </div>
//     </div>
//   );

//   if (loading) {
//     return (
//       <section className="bg-white py-6 sm:py-8 lg:py-10">
//         <div className="mx-auto max-w-[1760px] px-4 sm:px-6 lg:px-8">
//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
//             <h2 className="text-xl font-bold text-[#1f2937] sm:text-2xl">
//               Loading category...
//             </h2>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   if (!categoryGroup) {
//     return (
//       <section className="bg-white py-6 sm:py-8 lg:py-10">
//         <div className="mx-auto max-w-[1760px] px-4 sm:px-6 lg:px-8">
//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
//             <h2 className="text-xl font-bold text-[#1f2937] sm:text-2xl">
//               Category not found
//             </h2>
//             <p className="mt-2 text-sm text-slate-500 sm:text-[15px]">
//               The selected category is not available right now.
//             </p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="bg-white py-4 sm:py-5 lg:py-6">
//       <div className="mx-auto max-w-[1760px] px-3 sm:px-4 md:px-5 lg:px-5 xl:px-6 2xl:px-8">
//         <div className="mb-4 flex flex-wrap items-center gap-2 text-[12px] text-slate-500 sm:text-[13px]">
//           <button
//             type="button"
//             onClick={() => navigate("/")}
//             className="transition hover:text-[#ff3f6c]"
//           >
//             Home
//           </button>

//           <ChevronRight size={14} className="text-slate-400" />

//           <button
//             type="button"
//             onClick={() => navigate(`/category/${slug}`)}
//             className="font-medium text-[#282c3f] transition hover:text-[#ff3f6c]"
//           >
//             {categoryGroup.category}
//           </button>

//           {selectedSub && (
//             <>
//               <ChevronRight size={14} className="text-slate-400" />
//               <span className="font-medium capitalize text-[#ff3f6c]">
//                 {selectedSubLabel}
//               </span>
//             </>
//           )}
//         </div>

//         <div className="mb-2 flex flex-wrap items-center gap-2">
//           <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-[12px] font-semibold text-slate-700">
//             <MapPin size={14} className="text-[#ff3f6c]" />
//             {selectedState
//               ? selectedCities.length
//                 ? `${selectedState} | ${selectedCities.join(", ")}`
//                 : `${selectedState} | All Cities`
//               : "All Locations"}
//           </div>
//         </div>

//         <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
//           <h1 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[20px] font-bold leading-tight text-[#282c3f] sm:text-[24px] lg:text-[28px]">
//             <span>{selectedSub ? selectedSubLabel : categoryGroup.category}</span>
//             <span className="font-normal text-slate-500">
//               {filteredItems.length} items
//             </span>
//           </h1>

//           <div
//             className="relative flex shrink-0 items-center gap-2"
//             ref={sortMenuRef}
//           >
//             <button
//               type="button"
//               onClick={() => setShowMobileFilters(true)}
//               className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#282c3f] transition hover:border-[#ff3f6c] hover:text-[#ff3f6c] lg:hidden"
//               aria-label="Open filters"
//               title="Filters"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-4 w-4"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <path d="M3 6h18" />
//                 <path d="M7 12h10" />
//                 <path d="M10 18h4" />
//               </svg>
//             </button>

//             <button
//               type="button"
//               onClick={() => setShowSortMenu((prev) => !prev)}
//               className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#282c3f] transition hover:border-[#ff3f6c] hover:text-[#ff3f6c] sm:h-10 sm:w-10"
//               aria-label="Sort products"
//               title={sortBy}
//             >
//               <ArrowUpDown size={16} />
//             </button>

//             {showSortMenu && (
//               <div className="absolute right-0 top-11 z-30 w-[190px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
//                 <div className="border-b border-slate-100 px-3 py-2 text-[12px] font-semibold uppercase tracking-wide text-slate-500">
//                   Sort
//                 </div>

//                 <div className="py-1">
//                   {sortOptions.map((option) => (
//                     <button
//                       key={option}
//                       type="button"
//                       onClick={() => {
//                         setSortBy(option);
//                         setShowSortMenu(false);
//                       }}
//                       className={`flex w-full items-center justify-between px-3 py-2 text-left text-[13px] transition ${
//                         sortBy === option
//                           ? "bg-pink-50 font-semibold text-[#ff3f6c]"
//                           : "text-[#282c3f] hover:bg-slate-50"
//                       }`}
//                     >
//                       <span>{option}</span>
//                       {sortBy === option && <span>•</span>}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-6 xl:gap-8">
//           <aside className="hidden lg:block lg:w-[260px] lg:shrink-0 xl:w-[280px]">
//             <div className="sticky top-24 overflow-hidden rounded-xl border border-slate-200">
//               <FilterSidebar />
//             </div>
//           </aside>

//           <div className="min-w-0 flex-1">
//             {filteredItems.length === 0 ? (
//               <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
//                 <p className="text-[15px] text-slate-500">
//                   No datasets available for this filter and location.
//                 </p>
//               </div>
//             ) : (
//               <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-9 lg:grid-cols-4 xl:grid-cols-5 lg:gap-x-5 lg:gap-y-10">
//                 {filteredItems.map((item, index) => {
//                   const detail = detailsMap[item.slug];
//                   const price = Number(detail?.price || 0);
//                   const oldPrice = Number(detail?.oldPrice || price + 200);
//                   const discount =
//                     oldPrice > price
//                       ? Math.round(((oldPrice - price) / oldPrice) * 100)
//                       : 0;

//                   const isWishlisted = wishlistIds.includes(item.slug);

//                   return (
//                     <div key={item.slug} className="group min-w-0">
//                       <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#f3f4f6]">
//                         <Link to={`/dataset/${item.slug}`} className="block h-full w-full">
//                           <img
//                             src={detail?.heroImage || item.image}
//                             alt={item.title}
//                             className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
//                           />
//                         </Link>

//                         <button
//                           type="button"
//                           onClick={(e) => {
//                             e.preventDefault();
//                             e.stopPropagation();
//                             toggleWishlist(item, detail);
//                           }}
//                           className="absolute right-2 top-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105"
//                           aria-label={
//                             isWishlisted ? "Remove from wishlist" : "Add to wishlist"
//                           }
//                         >
//                           <Heart
//                             size={17}
//                             strokeWidth={2}
//                             className={
//                               isWishlisted
//                                 ? "fill-[#ff3f6c] text-[#ff3f6c]"
//                                 : "text-slate-700"
//                             }
//                           />
//                         </button>

//                         {index % 4 === 0 && (
//                           <span className="absolute left-2 top-2 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 shadow-sm">
//                             AD
//                           </span>
//                         )}
//                       </div>

//                       <div className="pt-3">
//                         <h3 className="truncate text-[15px] font-bold leading-none text-[#282c3f] sm:text-[15px] lg:text-[16px]">
//                           {selectedSub ? selectedSubLabel : categoryGroup.category}
//                         </h3>

//                         <p className="mt-2 truncate text-[13px] leading-none text-slate-700 sm:text-[13px] lg:text-[14px]">
//                           {item.title}
//                         </p>

//                         <div className="mt-3 flex flex-wrap items-center gap-2">
//                           <span className="text-[15px] font-bold text-[#111827] sm:text-[16px]">
//                             Rs. {price}
//                           </span>

//                           <span className="text-[12px] text-slate-400 line-through sm:text-[13px]">
//                             Rs. {oldPrice}
//                           </span>

//                           {discount > 0 && (
//                             <span className="text-[12px] font-medium text-[#f97316]">
//                               ({discount}% OFF)
//                             </span>
//                           )}
//                         </div>

//                         <p className="mt-2 truncate text-[12px] text-slate-500">
//                           Explore complete dataset details and preview access
//                         </p>

//                         <Link
//                           to={`/dataset/${item.slug}`}
//                           className="mt-4 inline-flex h-[42px] w-full items-center justify-center rounded-lg border border-slate-300 bg-white text-[12px] font-semibold uppercase tracking-wide text-[#282c3f] transition hover:border-slate-400"
//                         >
//                           View Details
//                         </Link>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </div>
//         </div>

//         {showMobileFilters && (
//           <div className="fixed inset-0 z-50 bg-black/40 lg:hidden">
//             <button
//               type="button"
//               aria-label="Close filters overlay"
//               onClick={() => setShowMobileFilters(false)}
//               className="absolute inset-0 h-full w-full"
//             />

//             <div className="absolute left-0 top-0 h-full w-[88%] max-w-[340px] overflow-y-auto bg-white shadow-xl sm:max-w-[360px]">
//               <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4">
//                 <h3 className="text-[16px] font-bold text-[#282c3f]">
//                   Filters
//                 </h3>

//                 <button
//                   type="button"
//                   aria-label="Close filters"
//                   onClick={() => setShowMobileFilters(false)}
//                   className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#ff3f6c]"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>

//               <FilterSidebar />
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }