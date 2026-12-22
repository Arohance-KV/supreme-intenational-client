// Streams instantly on navigation so a product click feels immediate while the
// server component fetches the product. Mirrors the detail page's layout (gallery
// left, buying column right) so the swap to real content is seamless.
const bone = 'animate-pulse rounded-lg bg-[#eef0f6]';

export default function Loading() {
  return (
    <div className="font-display w-full overflow-x-clip bg-white">
      <div className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-10">
        <div className="grid gap-6 sm:pt-6 lg:pt-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-16">
          <div className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4">
            <div className="-mx-4 aspect-square flex-1 animate-pulse bg-[#f3f4f8] sm:mx-0 sm:rounded-[24px]" />
            <div className="hidden lg:flex lg:w-[84px] lg:flex-col lg:gap-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-[84px] w-[84px] animate-pulse rounded-2xl bg-[#f3f4f8]" />
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className={`${bone} h-3.5 w-36`} />
            <div className={`${bone} mt-4 h-9 w-4/5`} />
            <div className={`${bone} mt-8 h-8 w-36`} />
            <div className={`${bone} mt-2 h-3.5 w-40`} />
            <div className="mt-7 flex gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className={`${bone} h-11 w-20 rounded-full`} />
              ))}
            </div>
            <div className="mt-7 flex gap-2.5">
              <div className={`${bone} h-14 w-[150px] rounded-full`} />
              <div className={`${bone} h-14 flex-1 rounded-full`} />
            </div>
            <div className={`${bone} mt-3 h-14 w-full rounded-full`} />
            <div className="mt-7 h-[210px] animate-pulse rounded-[20px] bg-[#f6f7fb]" />
          </div>
        </div>
      </div>
    </div>
  );
}
