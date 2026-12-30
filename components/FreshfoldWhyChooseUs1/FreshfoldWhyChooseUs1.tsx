"use client";
import { mapThemeUploadAssetsInData, freshfoldAsset , useFreshfoldReveal } from "../../../lib/freshfoldAssets";
import { WebsiteIcon } from "../../../lib/websiteIcons";

export default function FreshfoldWhyChooseUs1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData(data) as Record<string, unknown>;
  const image = freshfoldAsset(String(data.careImage || ""));
  const points = Array.isArray(data.carePoints) ? (data.carePoints as Record<string, string>[]) : [];
  const reveal = useFreshfoldReveal<HTMLDivElement>(40, 28);
  return (
    <section id="why" className="relative overflow-hidden bg-white" style={{ fontFamily: "var(--font-body)" }}>
      <div className="relative w-full lg:min-h-[480px]">
        <div className="pointer-events-none relative h-[70vw] min-h-[260px] w-full sm:h-[420px] lg:absolute lg:inset-0 lg:h-full">
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover object-[65%_center]" />
        </div>
        <img src={image} alt={String(data.careImageAlt || "")} className="absolute inset-y-0 left-0 z-20 h-[70vw] min-h-[260px] w-full object-cover object-[65%_center] opacity-0 sm:h-[420px] lg:h-full lg:w-[34%]" data-editor-media data-editor-media-type="image" data-editor-media-overlay="show" data-editor-media-src={image} />
        <div className="relative z-30 ml-auto w-full lg:w-[69%] lg:pt-6">
          <div className="absolute inset-0 bg-white lg:top-6" style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)" }} />
          <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[40%] w-[7%] lg:block" style={{ background: "linear-gradient(180deg, var(--primary-bg), color-mix(in srgb, var(--primary-bg) 75%, #04424a))", clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }} />
          <div ref={reveal.ref} style={reveal.style} className="relative z-20 px-5 py-9 sm:px-8 lg:min-h-[456px] lg:py-8 lg:pl-[16%] lg:pr-[7%]">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10" style={{ background: "var(--primary-bg)" }} />
              <span data-editor-inline-format-key="tagline" className="text-xs font-extrabold uppercase tracking-[0.14em] sm:text-sm" style={{ color: "var(--secondary-text)" }}>{String(data.tagline ?? "")}</span>
            </div>
            <h2 className="text-[30px] font-extrabold leading-[1.12] sm:text-[38px] lg:text-[clamp(28px,2.9vw,54px)]" style={{ fontFamily: "var(--font-heading)", color: "var(--secondary-text)" }}>
              <span data-editor-inline-format-key="heading" className="block">{String(data.heading ?? "")}</span>
              <span data-editor-inline-format-key="headingAccent" className="mt-1 block" style={{ color: "var(--primary-bg)" }}>{String(data.headingAccent ?? "")}</span>
            </h2>
            <p data-editor-inline-format-key="intro" className="mt-4 max-w-[900px] text-sm font-medium leading-[1.6] sm:text-base" style={{ color: "var(--secondary-text)" }}>{String(data.intro ?? "")}</p>
            <div className="mt-5 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-3 border-b py-4" style={{ borderColor: "color-mix(in srgb, var(--primary-bg) 25%, transparent)" }}>
                  <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] text-white xl:h-[60px] xl:w-[60px]" style={{ background: "linear-gradient(135deg, var(--primary-bg), color-mix(in srgb, var(--primary-bg) 75%, #04424a))" }}>
                    <WebsiteIcon name={String(point.icon || "Award")} className="h-7 w-7" />
                  </span>
                  <span className="h-12 w-px shrink-0 bg-[#0c3440]/60" />
                  <div>
                    <h3 className="text-[17px] font-extrabold leading-tight" style={{ color: "var(--secondary-text)" }}>{point.pointTitle}</h3>
                    <p className="mt-1 text-[13px] font-medium leading-[1.45]" style={{ color: "var(--secondary-text)" }}>{point.pointText}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
(FreshfoldWhyChooseUs1 as typeof FreshfoldWhyChooseUs1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["tagline","heading","headingAccent","intro","careImage","careImageAlt","carePoints"];
(FreshfoldWhyChooseUs1 as typeof FreshfoldWhyChooseUs1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = {
  "tagline": "WHY CHOOSE US",
  "heading": "We Deliver Spotless",
  "headingAccent": "Laundry Results",
  "intro": "With fabric expertise, quick turnaround and a commitment to hygiene, we make sure your clothes stay fresh, safe and well looked after.",
  "careImage": "assets/img/why-choose.webp",
  "careImageAlt": "Commercial washing machines in a laundry",
  "carePoints": [
    {
      "icon": "Award",
      "pointTitle": "Skilled Team",
      "pointText": "Trained fabric care specialists."
    },
    {
      "icon": "Clock",
      "pointTitle": "Quick Turnaround",
      "pointText": "On-time pickup and delivery."
    },
    {
      "icon": "Shield",
      "pointTitle": "Gentle Care",
      "pointText": "Safe detergents and fabric-wise washing."
    },
    {
      "icon": "Sparkles",
      "pointTitle": "Complete Solutions",
      "pointText": "Wash, dry clean and ironing under one roof."
    }
  ]
};
