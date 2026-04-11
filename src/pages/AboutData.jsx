export default function AboutData() {
  const highlights = [
    {
      title: "Why Our Data",
      points: [
        "Affordable B2B lead data for sales and marketing",
        "Updated business records",
        "Easy Excel format for quick filtering",
        "Useful for outreach, promotions, and lead generation",
      ],
    },
    {
      title: "Who We Cover",
      points: [
        "Manufacturers",
        "Dealers and Distributors",
        "Retailers",
        "Importers and Exporters",
        "SMEs, MSMEs and Pvt Ltd Companies",
      ],
    },
    {
      title: "What You Get",
      points: [
        "Company name",
        "Contact person or business contact",
        "Mobile number",
        "Email address",
        "City, state and full address",
        "Business category",
      ],
    },
    {
      title: "File Format",
      points: [
        "Microsoft Excel file",
        "Easy to sort and search",
        "Ready to download and use",
      ],
    },
  ];

  const usageCards = [
    {
      title: "Best For",
      text: "Use our data for bulk SMS, email marketing, telecalling, lead generation, dealer search, vendor search, and business promotions.",
    },
    {
      title: "Data Sources",
      text: "Our business data is collected from directories, B2B portals, public listings, exhibitions, trade records, and market-based sources.",
    },
    {
      title: "Download Process",
      text: "Choose your category, complete payment, and get instant access to downloadable data files for desktop, laptop, and mobile use.",
    },
  ];

  const categories = [
    "All India B2B Companies Data",
    "MSME Companies Data",
    "Manufacturers Data",
    "Dealers and Distributors Data",
    "Retailers and Traders Data",
    "Exporters and Importers Data",
    "Corporate Companies Data",
    "Pvt Ltd Companies Data",
    "Start-Up Companies Data",
    "Professional Service Providers Data",
    "International Buyers and Sellers Data",
    "Exhibitors Data",
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-[#0f1535] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
              About Our Data
            </p>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              Business Data Built For B2B Sales Growth
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">
              Our platform helps businesses find the right leads faster with
              structured company data, contact details, and business category
              information that is easy to search, download, and use.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-lg font-bold text-[#0f1535]">{item.title}</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-[6px] h-2 w-2 rounded-full bg-red-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {usageCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-gradient-to-br from-white to-slate-100 p-6 shadow-sm ring-1 ring-slate-200"
            >
              <h3 className="text-xl font-bold text-[#0f1535]">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-slate-100 px-6 py-5">
            <h2 className="text-2xl font-bold text-[#0f1535]">
              Popular Data Categories
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore the most requested business data segments in our platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((item, index) => (
              <div
                key={item}
                className={`flex items-center gap-3 px-6 py-4 text-sm font-medium text-slate-700 ${
                  index !== categories.length - 1
                    ? "border-b border-slate-100"
                    : ""
                } ${
                  index % 3 !== 2 ? "lg:border-r lg:border-slate-100" : ""
                }`}
              >
                <span className="text-lg font-bold text-red-500">›</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}