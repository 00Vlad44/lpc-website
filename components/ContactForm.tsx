import { siteContent } from "@/lib/content";

export default function ContactForm({ dark = false }: { dark?: boolean }) {
  const fieldCls = dark
    ? "w-full border border-white/25 bg-white/[0.06] px-4 py-3.5 text-base text-white outline-none placeholder:text-white/40 focus:border-white/50 focus-visible:outline-none"
    : "w-full border border-lpc-ink/15 bg-white px-4 py-3.5 text-base text-lpc-ink outline-none placeholder:text-lpc-slate/70 focus:border-lpc-ink/40 focus-visible:outline-none";
  const labelCls = dark
    ? "mb-2 block text-[0.95rem] font-medium text-white"
    : "mb-2 block text-[0.95rem] font-medium";
  const buttonCls = dark
    ? "inline-flex items-center justify-center bg-white px-9 py-3.5 text-base font-medium text-lpc-purple transition-colors hover:bg-lpc-gold hover:text-lpc-ink"
    : "inline-flex items-center justify-center bg-lpc-purple px-9 py-3.5 text-base font-medium text-white transition-colors hover:bg-lpc-purple-light";
  return (
    <form
      action={siteContent.forms.contactEndpoint}
      method="POST"
      className="space-y-4"
    >
      {/* FormSubmit settings: subject line, table layout, honeypot field against bots */}
      <input type="hidden" name="_subject" value="New message from the LPC website" />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldCls}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldCls}
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="organization"
          className={labelCls}
        >
          Organization <span className={dark ? "font-normal text-white/60" : "font-normal text-lpc-slate"}>(optional)</span>
        </label>
        <input
          id="organization"
          name="organization"
          type="text"
          autoComplete="organization"
          className={fieldCls}
          placeholder="Firm, school, or company"
        />
      </div>
      <div>
        <label htmlFor="message" className={labelCls}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className={fieldCls}
          placeholder="How can we help?"
        />
      </div>
      <button
        type="submit"
        className={buttonCls}
      >
        Send message
      </button>
    </form>
  );
}
