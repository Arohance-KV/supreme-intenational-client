// Streams instantly on navigation so the page never feels frozen while the
// server component fetches products. Shaped like the results view.
export default function Loading() {
  const block = 'animate-pulse rounded-[18px] bg-white';
  return (
    <div className="relative min-h-screen w-full bg-[#f3f4f9]">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[#f3f4f9]" />
      <div className="relative z-[1] mx-auto flex max-w-[1440px] flex-col gap-4 px-4 pb-10 pt-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:gap-7">
          <div className="h-[58px] w-48 animate-pulse rounded-xl bg-white" />
          <div className="h-[50px] flex-1 animate-pulse rounded-[14px] bg-white" />
        </div>
        <div className="h-[42px] animate-pulse rounded-full bg-white/70" />
        <div className="flex items-start gap-6">
          <div className={`${block} hidden h-[520px] w-[288px] shrink-0 lg:block`} />
          <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(188px,1fr))] sm:gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className={`${block} h-[330px] rounded-2xl`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
