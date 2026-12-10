import DcFooter from '@/components/DcFooter';
import ClientCaseStudies from './ClientCaseStudies';
import { getClientLogos, getCaseStudies } from '@/lib/content';

const mono = 'font-jbmono uppercase';

export default async function ClientsPage() {
  const [logos, cases] = await Promise.all([getClientLogos(), getCaseStudies()]);

  return (
    <main className="font-display relative min-h-screen w-full overflow-x-hidden bg-[#eef0f8] text-ink selection:bg-[rgba(23,155,142,0.22)]">
      {/* ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(55%_45%_at_100%_0%,rgba(20,155,142,.16),transparent_60%),radial-gradient(50%_45%_at_0%_6%,rgba(58,60,152,.16),transparent_60%),linear-gradient(180deg,#eef0f8_0%,#f2f1f7_50%,#eef0f8_100%)]" />

      <div className="relative z-[1] mx-auto max-w-[1180px] px-4 sm:px-6">

        {/* HEADER */}
        <section className="pb-8 pt-12 text-center sm:pb-10 sm:pt-[88px]">
          <div className={`${mono} mb-4 text-[11px] tracking-[.22em] text-accent sm:text-xs`}>Clients &amp; Case Studies</div>
          <h1 className="mx-auto mb-4 text-[36px] font-extrabold leading-[1.04] tracking-[-.035em] text-indigo sm:text-[56px] lg:text-[68px] lg:leading-[1.02]">Trusted across industries.</h1>
          <p className="mx-auto max-w-[56ch] text-[15px] leading-[1.6] text-slate sm:text-[18px]">From IT and manufacturing to banking and retail, 500+ teams run their corporate gifting on Supreme.</p>
        </section>

        {/* LOGO WALL */}
        {logos.length > 0 && (
          <section className="pb-14 sm:pb-[72px]">
            <div className="mb-5 flex items-center gap-4">
              <div className="h-px flex-1 bg-[rgba(42,43,106,.14)]" />
              <div className={`${mono} text-[11px] tracking-[.18em] text-muted`}>Our clients</div>
              <div className="h-px flex-1 bg-[rgba(42,43,106,.14)]" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] sm:gap-3.5">
              {logos.map((l) => (
                <div key={l._id} className="group flex h-20 items-center justify-center rounded-[18px] border border-white/90 bg-white px-4 shadow-[0_6px_20px_rgba(34,36,90,.06)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(34,36,90,.14)] sm:h-24 sm:px-[22px]">
                  {l.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={l.logoUrl} alt={l.name} loading="lazy" className="max-h-11 max-w-full object-contain opacity-75 grayscale transition group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-[52px]" />
                  ) : (
                    <span className="text-center text-[13px] font-extrabold text-indigo sm:text-[15px]">{l.name}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* case studies (Success stories) */}
        <ClientCaseStudies items={cases} />

        {/* testimonial */}
        <section className="pb-16 sm:pb-24">
          <figure className="relative m-0 overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#1c1d44,#2a2b6a_60%,#1f5f6b)] px-6 py-12 text-center shadow-[0_28px_70px_rgba(42,43,106,.28)] sm:px-14 sm:py-[72px]">
            <div aria-hidden className="h-14 text-[120px] font-extrabold leading-[.6] text-[#9fe7dc]">&ldquo;</div>
            <blockquote className="mx-auto mb-9 max-w-[30em] text-[19px] font-medium leading-[1.45] tracking-[-.01em] text-white sm:text-[26px]">Supreme has been our gifting partner for nearly a decade. The new platform lets our teams self-serve catalogues and quotations, what used to take days now takes an afternoon.</blockquote>
            <figcaption className="inline-flex items-center gap-3.5 text-left">
              <div className="h-12 w-12 rounded-full bg-[linear-gradient(135deg,#179b8e,#13b89f)]" />
              <div>
                <div className="text-[15px] font-bold text-white">Head of Admin &amp; Procurement</div>
                <div className="text-[13px] text-white/70">Leading IT services firm, Bangalore</div>
              </div>
            </figcaption>
          </figure>
        </section>
      </div>

      <DcFooter />
    </main>
  );
}
