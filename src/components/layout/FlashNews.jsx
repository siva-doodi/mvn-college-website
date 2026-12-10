
const newsItems = [
  "AP OAMDC – Degree admissions are available now!",
  "2026–2027 Academic Year admissions in progress",
  "Applications are invited for the academic year 2026–2027",
  "Admissions open for all undergraduate courses!",
];

export default function FlashNews() {
  return (
    <section
      aria-label="Flash news"
      className="relative flex min-h-[62px] w-full items-center overflow-hidden border-y-2 border-[#c3a365] bg-[#fffdf8]"
    >
      {/* Scrolling news */}
      <div className="flash-viewport absolute inset-0 overflow-hidden">
        <div className="flash-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flash-group flex shrink-0 items-center"
              aria-hidden={group === 1}
            >
              {newsItems.map((news, index) => (
                <div
                  key={index}
                  className="flex shrink-0 items-center gap-3 pr-10 sm:gap-4 sm:pr-14"
                >
                  <span className="rounded-full bg-[#f5e9c9] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#075e59] sm:text-xs">
                    New
                  </span>

                  <span className="whitespace-nowrap text-[15px] font-semibold text-[#075e59] sm:text-lg">
                    {news}
                  </span>

                  <span className="text-lg font-bold text-[#c3a365]">
                    •
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Flash News label */}
      <div className="relative z-10 flex items-center self-stretch bg-[#fffdf8] py-2 pl-3 pr-4 sm:pl-4">
        <div className="flex h-[52px] items-center justify-center gap-2.5 rounded-l-[18px] rounded-r-[40px] bg-[#00645f] px-5 shadow-md sm:h-[58px] sm:px-8">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e6c477] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#e6c477]" />
          </span>

          <h2 className="whitespace-nowrap font-serif text-xl font-bold text-white sm:text-3xl">
            Flash News
          </h2>
        </div>
      </div>
    </section>
  );
}
