import { detailPageData, saleItems } from "../data/categoryDetails";

function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function mapDatasetsObjectToArray(dataObject) {
  return Object.entries(dataObject || {}).map(([slug, value]) => ({
    slug,
    ...value,
  }));
}

export async function getAllDatasets() {
  await delay();
  return mapDatasetsObjectToArray(detailPageData);
}

export async function getDatasetBySlug(slug) {
  await delay();
  const normalizedSlug = decodeURIComponent(slug || "").trim();
  return detailPageData[normalizedSlug] || null;
}

export async function getDatasetsByCategory(categorySlug) {
  await delay();

  const allDatasets = mapDatasetsObjectToArray(detailPageData);

  const categoryMap = {
    "real-estate": "Real Estate",
    hostels: "Hostels",
    hospitals: "Hospitals",
    overseas: "Overseas",
    education: "Education Institutes",
  };

  const categoryName = categoryMap[categorySlug];

  if (!categoryName) return [];

  return allDatasets.filter(
    (item) =>
      String(item.category || "").toLowerCase() === categoryName.toLowerCase()
  );
}

export async function getBestSellerItems() {
  await delay();

  return [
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
}

export async function getSaleItems() {
  await delay();
  return saleItems || [];
}


export async function getSpecialOffers() {
    await delay();
  
    return [
      {
        id: 1,
        slug: "premium-villas",
        title: "Premium Villas",
        category: "Real Estate",
        tags: ["PROPERTY", "SALES", "HOMES"],
        description:
          "Explore premium villas and trusted property deals in prime locations.Explore premium villas and trusted property deals in prime locations.",
        provider: "Urban Nest Realty",
        price: "18999",
        oldPrice: "24999",
        image:
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
        highlighted: false,
      },
      {
        id: 2,
        slug: "fine-dining-deals",
        title: "Fine Dining Deals",
        category: "Restaurants",
        tags: ["FOOD", "DINING", "OFFERS"],
        description:
          "Discover top restaurants and exclusive meal packages.Explore premium villas and trusted property deals in prime locations.",
        provider: "Royal Table",
        price: "999",
        oldPrice: "1499",
        image:
          "https://images.unsplash.com/photo-1514933651103-005eec06c04b",
        highlighted: true,
      },
      {
        id: 3,
        slug: "health-packages",
        title: "Health Packages",
        category: "Hospitals",
        tags: ["HEALTHCARE", "CARE"],
        description:
          "Access reliable hospitals and quality treatment services.Explore premium villas and trusted property deals in prime locations.",
        provider: "City Care",
        price: "2499",
        oldPrice: "3299",
        image:
          "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc",
        highlighted: false,
      },
      {
        id: 4,
        slug: "luxury-rooms",
        title: "Luxury Rooms",
        category: "Hotels",
        tags: ["STAY", "ROOMS"],
        description:
          "Book elegant rooms with modern facilities.Explore premium villas and trusted property deals in prime locations.",
        provider: "Grand Horizon",
        price: "3999",
        oldPrice: "5200",
        image:
          "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
        highlighted: false,
      },
      {
        id: 5,
        slug: "skill-courses",
        title: "Skill Courses",
        category: "Education",
        tags: ["LEARNING", "COURSES"],
        description:
          "Professional learning programs for career growth.Explore premium villas and trusted property deals in prime locations.",
        provider: "Bright Academy",
        price: "4499",
        oldPrice: "6000",
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7",
        highlighted: false,
      },
    ];
  }


  export async function getFlashSaleItems() {
    await delay();
  
    return [
      {
        id: 1,
        title: "Premium Villas",
        slug: "premium-villas",
        category: "REAL ESTATE",
        price: "54.78",
        oldPrice: "70.00",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      },
      {
        id: 2,
        title: "Luxury Apartments",
        slug: "luxury-apartments",
        category: "PROPERTY, SALES",
        price: "34.56",
        oldPrice: "50.00",
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
      },
      {
        id: 3,
        title: "Dream Homes",
        slug: "dream-homes",
        category: "HOMES, PROPERTY",
        price: "14.56",
        oldPrice: "20.00",
        image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
      },
      {
        id: 4,
        title: "Commercial Spaces",
        slug: "commercial-spaces",
        category: "OFFICES, SALES",
        price: "76.12",
        oldPrice: "99.00",
        image: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
      },
      {
        id: 5,
        title: "Plots & Lands",
        slug: "plots-lands",
        category: "LAND, PROPERTY",
        price: "76.12",
        oldPrice: "99.00",
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
      },
    ];
  }