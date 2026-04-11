import { Link } from "react-router-dom";
import {
  MapPin,
  Building2,
  ArrowRight,
  Database,
  BadgePercent,
} from "lucide-react";

const locationGroups = [
  {
    title: "Popular State / City Data",
    items: [
      "Hyderabad",
      "Bangalore",
      "Chennai",
      "Vijayawada",
      "Visakhapatnam",
      "Guntur",
      "Delhi / NCR",
      "Noida",
      "Mumbai",
      "Pune",
      "Kolkata",
      "Ahmedabad",
    ],
  },
  {
    title: "State Wise Data",
    items: [
      "Andhra Pradesh",
      "Telangana",
      "Tamil Nadu",
      "Karnataka",
      "Kerala",
      "Maharashtra",
      "Delhi",
      "Uttar Pradesh",
      "Gujarat",
      "Rajasthan",
      "Punjab",
      "West Bengal",
    ],
  },
];

export default function LocationDataPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-[#0f1535] text-white">
        <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
              <MapPin size={16} />
              City / State Wise Business Data
            </div>

            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              State / City Wise Companies Data
            </h1>

            <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
              Find location-based business data to reach the right customers,
              grow your marketing campaigns, and connect with targeted company
              profiles faster.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Info Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0f1535]">
              <Database size={20} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Updated Company Data
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Get company name, address, phone number, email, website, business
              category, and other useful details in a structured format.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Building2 size={20} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Location Based Targeting
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Search by city or state and connect with companies, distributors,
              dealers, SMEs, corporates, exporters, and service providers.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BadgePercent size={20} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Special Discount Offer
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Flat 30% discount on every data purchase. Use the location-wise
              data section to explore available datasets quickly.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
                Browse Data
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                Choose by State or City
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Select the location you need and continue to your sample or data
                enquiry page.
              </p>
            </div>

            <Link
              to="/get-sample-data"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f1535] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1a2250]"
            >
              Get Sample Data
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 space-y-8">
            {locationGroups.map((group) => (
              <section key={group.title}>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900">
                    {group.title}
                  </h3>
                  <div className="h-px flex-1 bg-slate-200 ml-4" />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((item) => (
                    <Link
                      key={item}
                      to={`/get-sample-data?location=${encodeURIComponent(item)}`}
                      className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-[#0f1535] hover:bg-white hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0f1535] ring-1 ring-slate-200 transition group-hover:bg-[#0f1535] group-hover:text-white">
                          <MapPin size={18} />
                        </div>
                        <span className="text-sm font-semibold text-slate-800">
                          {item}
                        </span>
                      </div>

                      <ArrowRight
                        size={18}
                        className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#0f1535]"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}