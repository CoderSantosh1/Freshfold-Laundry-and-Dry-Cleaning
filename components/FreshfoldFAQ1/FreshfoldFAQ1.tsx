"use client";
import { mapThemeUploadAssetsInData , useFreshfoldReveal } from "../../../lib/freshfoldAssets";

export default function FreshfoldFAQ1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData(data) as Record<string, unknown>;
  const items = Array.isArray(data.laundryFaqs) ? (data.laundryFaqs as Record<string, string>[]) : [];
  const reveal = useFreshfoldReveal<HTMLDivElement>(0, 28);
  return (
    <section id="faq" className="bg-[#f7f8fa] px-4 py-16 sm:px-6 sm:py-20" style={{ fontFamily: "var(--font-body)" }}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="flex items-center justify-center gap-3 text-xs font-extrabold tracking-[0.2em]" style={{ color: "var(--secondary-text)" }}>
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
            {String(data.tagline || "")}
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-heading)", color: "var(--secondary-text)" }}>
            <span data-editor-inline-format-key="heading">{String(data.heading ?? "")}</span> <span data-editor-inline-format-key="headingAccent" style={{ color: "var(--primary-bg)" }}>{String(data.headingAccent ?? "")}</span>
          </h2>
        </div>
        <div className="border-t border-slate-200">
          {items.map((item, index) => (
            <div key={index} className="grid gap-2 border-b border-slate-200 py-6 sm:grid-cols-2 sm:gap-10 sm:py-7">
              <h3 className="text-base font-extrabold sm:text-lg" style={{ color: "var(--secondary-text)" }}>{item.query}</h3>
              <p className="text-sm leading-7 sm:text-[15px]" style={{ color: "var(--secondary-text)" }}>{item.reply}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
(FreshfoldFAQ1 as typeof FreshfoldFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["tagline","heading","headingAccent","laundryFaqs"];
(FreshfoldFAQ1 as typeof FreshfoldFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = {
  "tagline": "FAQS",
  "heading": "Frequently Asked",
  "headingAccent": "Questions",
  "laundryFaqs": [
    {
      "query": "What services do you offer?",
      "reply": "We offer wash and fold, dry cleaning, steam ironing, household linen cleaning and doorstep pickup and delivery."
    },
    {
      "query": "Is it safe for delicate fabrics?",
      "reply": "Yes. Every garment is sorted by fabric and colour, and delicates get a gentle cycle or dry cleaning as the care label requires."
    },
    {
      "query": "Do you provide pickup and delivery?",
      "reply": "Yes. Book a slot and our team collects your laundry from your door and brings it back fresh and folded."
    },
    {
      "query": "How much does the service cost?",
      "reply": "Pricing depends on the service, garment type and weight. We share a clear quote before any work begins."
    },
    {
      "query": "Do you serve businesses too?",
      "reply": "We serve households as well as salons, hotels, restaurants and offices with regular pickup schedules."
    }
  ]
};
