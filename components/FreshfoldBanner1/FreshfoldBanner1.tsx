"use client";
import { mapThemeUploadAssetsInData, freshfoldAsset, scrollToFreshfoldSection, useFreshfoldReveal } from "../../../lib/freshfoldAssets";

function go(event: React.MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute("href") || "";
  if (/^(https?:|mailto:|tel:)/i.test(href)) return;
  event.preventDefault();
  scrollToFreshfoldSection(href, 108);
}

export default function FreshfoldBanner1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData(data) as Record<string, unknown>;
  const image = freshfoldAsset(String(data.washImage || ""));
  const reveal = useFreshfoldReveal<HTMLDivElement>(40, 24);
  return (
    <section
      id="home"
      className="relative flex min-h-[520px] items-center overflow-visible text-white sm:min-h-[560px] lg:h-[calc(100dvh-195px)] lg:min-h-[520px] lg:max-h-[760px]"
      style={{ background: "var(--hero-bg)", fontFamily: "var(--font-body)" }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={image}
          alt={String(data.washImageAlt || "")}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center]"
        />
        <div
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--hero-bg) 88%, transparent) 0%, color-mix(in srgb, var(--hero-bg) 82%, transparent) 60%, color-mix(in srgb, var(--hero-bg) 92%, transparent) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, var(--hero-bg) 0%, color-mix(in srgb, var(--hero-bg) 92%, transparent) 46%, color-mix(in srgb, var(--hero-bg) 15%, transparent) 100%)",
          }}
        />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-[1700px] items-center px-5 pt-10 pb-24 sm:px-8 sm:pt-12 sm:pb-28 lg:px-[7%] lg:py-12 lg:pb-24">
        <div ref={reveal.ref} style={reveal.style} className="max-w-xl">
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-white sm:text-sm">
            <span className="h-[3px] w-8 shrink-0" style={{ background: "var(--primary-bg)" }} />
            <span data-editor-inline-format-key="tagline">{String(data.tagline ?? "")}</span>
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-heading)", color: "var(--hero-title)" }}>
            <span data-editor-inline-format-key="heading">{String(data.heading ?? "")}</span>
            <span data-editor-inline-format-key="headingAccent" className="mt-1 block" style={{ color: "var(--primary-bg)" }}>{String(data.headingAccent ?? "")}</span>
          </h1>
          <p data-editor-inline-format-key="intro" className="mt-4 max-w-md text-sm leading-6 text-white/90 sm:mt-5 sm:text-base">{String(data.intro ?? "")}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
            <a href={String(data.pickupHref || "#contact")} onClick={go} className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5" style={{ background: "var(--primary-bg)" }}>
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0z" /></svg>
              <span>{String(data.pickupButton || "")}</span>
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href={String(data.servicesHref || "#services")} onClick={go} className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-white/10">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white">
                <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-white"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span>{String(data.servicesButton || "")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
(FreshfoldBanner1 as typeof FreshfoldBanner1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["tagline","heading","headingAccent","intro","pickupButton","pickupHref","servicesButton","servicesHref","washImage","washImageAlt"];
(FreshfoldBanner1 as typeof FreshfoldBanner1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = {
  "id": "home",
  "tagline": "LAUNDRY & DRY CLEANING",
  "heading": "Fresh, Clean",
  "headingAccent": "Laundry Service",
  "intro": "Expert washing, dry cleaning and ironing with doorstep pickup and delivery, so your clothes come back fresh and neatly folded.",
  "pickupButton": "Schedule Pickup",
  "pickupHref": "#contact",
  "servicesButton": "Our Services",
  "servicesHref": "#services",
  "washImage": "assets/img/banner.webp",
  "washImageAlt": "Row of washing machines in a bright laundry"
};
