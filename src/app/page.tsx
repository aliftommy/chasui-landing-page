import { Footer } from "@/components/footer/Footer";
import { HeroScene } from "@/components/hero/HeroScene";
import { LinkViews } from "@/components/links/LinkViews";
import { SocialLinks } from "@/components/links/SocialLinks";
import { LogoBadge } from "@/components/profile/LogoBadge";
import { siteContent } from "@/lib/content/SiteContent";
import { cn, REVEAL, revealDelay } from "@/lib/ui/cn";

/*
 * Halaman link-in-bio. Semua teks & link diambil dari folder data/
 * (lihat README.md → "Mengubah isi situs").
 */
export default function Home() {
  const { brand, socials, menu, outlets, hours, scene, copyright } = siteContent;

  // urutan animasi muncul: logo, judul, tagline, sorotan, sosial media, tombol menu, footer
  const order = { logo: 0, title: 1, tagline: 2, highlights: 3, socials: 4, menu: 5, footer: 5 + menu.length };

  return (
    <div
      className={cn(
        "relative isolate mx-auto flex min-h-dvh max-w-[480px] flex-col overflow-hidden bg-page",
        "min-[520px]:my-6 min-[520px]:min-h-[calc(100dvh-48px)] min-[520px]:rounded-[28px] min-[520px]:shadow-card-frame",
      )}
    >
      <HeroScene alt={brand.heroAlt} settings={scene} />

      <main className="relative z-1 flex-[1_0_auto] -mt-11 px-6 pt-[calc(var(--logo)/2-22px)] pb-2 text-center [--logo:min(34vw,160px)]">
        {/* kubah lembut di atas panel */}
        <div
          aria-hidden="true"
          className="absolute -top-[38px] left-1/2 -z-10 h-[340px] w-[170%] -translate-x-1/2 rounded-[50%] bg-page shadow-[0_-10px_24px_-14px_rgb(150_80_30/0.25)]"
        />

        <LogoBadge src={brand.logo} fullSrc={brand.logoFull} alt={brand.logoAlt} style={revealDelay(order.logo)} />

        <h1
          className={cn(
            "mt-3.5 mb-0 font-serif text-[clamp(1.8rem,8vw,2.25rem)] leading-[1.1] font-semibold tracking-[-.01em] text-ink",
            REVEAL,
          )}
          style={revealDelay(order.title)}
        >
          {brand.name}
        </h1>

        <p
          className={cn(
            "mt-2 mb-0 flex items-center justify-center gap-3 font-serif text-[clamp(.95rem,4.2vw,1.08rem)] font-normal text-ink-soft italic",
            "before:h-px before:max-w-12 before:flex-[1_1_0] before:bg-line after:h-px after:max-w-12 after:flex-[1_1_0] after:bg-line",
            REVEAL,
          )}
          style={revealDelay(order.tagline)}
        >
          <span>{brand.tagline}</span>
        </p>

        <p
          className={cn("mt-2 mb-0 text-[.74rem] font-bold tracking-[.16em] text-brand uppercase", REVEAL)}
          style={revealDelay(order.highlights)}
        >
          {brand.highlights.map((text, i) => (
            <span key={`${i}-${text}`}>
              {i > 0 && (
                <>
                  {" "}
                  <span aria-hidden="true" className="mx-[.45em]">
                    •
                  </span>{" "}
                </>
              )}
              {text}
            </span>
          ))}
        </p>

        <SocialLinks items={socials.map((link) => link.toProps())} style={revealDelay(order.socials)} />

        <LinkViews
          menu={menu.map((link) => link.toProps())}
          lists={outlets.toProps()}
          revealStart={order.menu}
        />
      </main>

      <Footer hours={hours.toProps()} copyright={copyright} style={revealDelay(order.footer)} />
    </div>
  );
}
