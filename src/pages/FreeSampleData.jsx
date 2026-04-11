export default function FreeSampleData() {
  return (
    <div className="min-h-screen px-3 py-6">
      
      <div className="mx-auto max-w-[400px] rounded-lg border border-[#e5d4f5] bg-white shadow-sm">

        {/* HEADER */}
        <div className="bg-[#4d2f7f] px-4 py-2 rounded-t-lg">
          <h1 className="text-center text-[18px] font-semibold text-white">
            Enquiry For Free Sample Data
          </h1>
        </div>

        {/* FORM */}
        <div className="px-4 py-5 space-y-4">

          {/* NAME */}
          <div>
            <label className="text-[13px] font-medium text-gray-700">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter name"
              className="mt-1 h-9 w-full rounded border border-[#e5d4f5] px-3 text-[13px] outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-[13px] font-medium text-gray-700">
              E-mail <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter email"
              className="mt-1 h-9 w-full rounded border border-[#e5d4f5] px-3 text-[13px] outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>

          {/* MOBILE */}
          <div>
            <label className="text-[13px] font-medium text-gray-700">
              Mobile No <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter mobile"
              className="mt-1 h-9 w-full rounded border border-[#e5d4f5] px-3 text-[13px] outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>

          {/* ENQUIRY */}
          <div>
            <label className="text-[13px] font-medium text-gray-700">
              Enquiry <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter requirement"
              className="mt-1 h-9 w-full rounded border border-[#e5d4f5] px-3 text-[13px] outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>

          {/* CAPTCHA */}
          <div>
            <label className="text-[13px] font-medium text-gray-700">
              Code <span className="text-red-500">*</span>
            </label>

            <div className="mt-1 flex items-center gap-2">
              
              {/* CODE BOX */}
              <div className="flex h-10 w-[140px] items-center justify-center rounded border bg-[#f3e8ff] text-[18px] font-bold tracking-widest">
                RF4M
              </div>

              {/* REFRESH */}
              <button className="h-8 w-8 rounded bg-orange-500 text-white text-sm">
                ↻
              </button>
            </div>

            <input
              type="text"
              placeholder="Enter code"
              className="mt-2 h-9 w-full rounded border border-[#e5d4f5] px-3 text-[13px] outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>

          {/* NOTES */}
          <div className="text-[12px] text-red-600 space-y-1">
            <p>• Incomplete Queries will not be Answered</p>
            <p>• Please enter correct details</p>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-center gap-4 pt-2">
            <button className="rounded bg-purple-300 px-5 py-2 text-[13px] font-medium hover:bg-purple-400">
              SUBMIT
            </button>

            <button className="rounded bg-purple-300 px-5 py-2 text-[13px] font-medium hover:bg-purple-400">
              RESET
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}