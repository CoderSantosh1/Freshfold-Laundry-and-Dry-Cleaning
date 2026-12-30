"use client";
import { useState } from "react";
import { mapThemeUploadAssetsInData , useFreshfoldReveal } from "../../../lib/freshfoldAssets";

const line = "w-full border-0 border-b border-slate-300 bg-transparent py-1.5 text-sm outline-none focus:border-[var(--secondary-text)]";

export default function FreshfoldContact1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData(data) as Record<string, unknown>;
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const reveal = useFreshfoldReveal<HTMLDivElement>(0, 28);
  return (
    <section id="contact" className="bg-white px-4 py-16 sm:px-6 sm:py-20" style={{ fontFamily: "var(--font-body)", color: "var(--secondary-text)" }}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto max-w-3xl">
        <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.18em]">
          <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
          {String(data.tagline || "")}
        </p>
        <h2 className="mt-2 text-4xl font-extrabold sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
          <span data-editor-inline-format-key="heading">{String(data.heading ?? "")}</span> <span data-editor-inline-format-key="headingAccent" style={{ color: "var(--primary-bg)" }}>{String(data.headingAccent ?? "")}</span>
        </h2>
        <p data-editor-inline-format-key="intro" className="mt-3 max-w-xl text-sm leading-6" style={{ color: "var(--secondary-text)" }}>{String(data.intro ?? "")}</p>
        <form className="mt-6" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
          <div className="grid gap-x-10 sm:grid-cols-2">
            <label className="block text-sm font-semibold">{String(data.firstNameText ?? "First Name")}<input required className={line} /></label>
            <label className="mt-4 block text-sm font-semibold sm:mt-0">{String(data.lastNameText ?? "Last Name")}<input required className={line} /></label>
          </div>
          <label className="mt-4 block text-sm font-semibold">{String(data.emailText ?? "Email")}<input required type="email" className={line} /></label>
          <label className="mt-4 block text-sm font-semibold">{String(data.phoneText ?? "Phone")}
            <input required inputMode="numeric" value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))} className={line} />
          </label>
          <label className="mt-4 block text-sm font-semibold">{String(data.subjectText ?? "Subject")}<input required className={line} /></label>
          <label className="mt-4 block text-sm font-semibold">{String(data.messageText ?? "Message")}<textarea required rows={2} className={`${line} resize-none`} /></label>
          <button type="submit" className="mt-6 h-11 w-full rounded-full text-sm font-bold text-white" style={{ background: "var(--blue-bg)", fontFamily: "var(--font-button)" }}>{sent ? "Message sent" : String(data.submitText ?? "Send Message")}</button>
        </form>
      </div>
    </section>
  );
}
(FreshfoldContact1 as typeof FreshfoldContact1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["tagline","heading","headingAccent","intro","firstNameText","lastNameText","emailText","phoneText","subjectText","messageText","submitText"];
(FreshfoldContact1 as typeof FreshfoldContact1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = {
  "tagline": "CONTACT US",
  "heading": "Get in",
  "headingAccent": "Touch",
  "intro": "Have a question, need a quote, or want to schedule a laundry pickup? Fill out the form below and our team will get back to you shortly.",
  "firstNameText": "First Name *",
  "lastNameText": "Last Name *",
  "emailText": "Email *",
  "phoneText": "Phone Number *",
  "subjectText": "Subject *",
  "messageText": "Message *",
  "submitText": "Send Message"
};
