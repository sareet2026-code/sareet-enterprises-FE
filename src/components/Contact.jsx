import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10 gradient-soft" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
            Get In Touch
          </span>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Let's discuss your <span className="gradient-text">requirement</span>
          </h2>

          <p className="mt-4 text-muted-foreground">
            Send us your specifications and we'll get back with a competitive quote.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <form
            data-reveal
            onSubmit={(e) => {
              e.preventDefault();

              const form = e.target;
              const name = form.elements.namedItem("name").value;
              const email = form.elements.namedItem("email").value;
              const phone = form.elements.namedItem("phone").value;
              const message = form.elements.namedItem("message").value;

              const whatsappMessage = `Hello Sareet Enterprises,%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0A%0AMessage:%0A${message}`;

              window.open(`https://wa.me/918796460810?text=${whatsappMessage}`, "_blank");

              setSent(true);
              setTimeout(() => setSent(false), 4000);
              form.reset();
            }}
            className="card-elevated p-8 md:p-10"
          >
            <div className="grid gap-5">
              <Field label="Name" name="name" type="text" placeholder="Your full name" />
              <Field label="Email" name="email" type="email" placeholder="you@company.com" />
              <Field label="Phone" name="phone" type="tel" placeholder="+91 00000 00000" />

              <div>
                <label className="text-sm font-medium text-ink">Message</label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us about the chemicals you need, quantities, and grades…"
                  className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-green focus:shadow-soft"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
              >
                {sent ? (
                  "Message Sent ✓"
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="space-y-5" data-reveal>
            <div className="card-elevated overflow-hidden">
              <iframe
                title="Map"
                src="https://www.google.com/maps?q=28.513639,77.410139&z=17&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                className="block border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <InfoRow icon={MapPin} title="Address">
              Unit - 1071, Tower A, sector 90 Noida - 201305 Uttar Pradesh
            </InfoRow>

            <InfoRow icon={Phone} title="Phone">
              <a href="tel:+918796460810" className="hover:text-brand-green">
                +91 8796460810
              </a>
            </InfoRow>

            <InfoRow icon={Mail} title="Email">
              <a href="mailto:info@sareetenterprises.com" className="hover:text-brand-green">
                info@sareetenterprises.com
              </a>
            </InfoRow>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type, placeholder }) {
  return (
    <div>
      <label className="text-sm font-medium text-ink">{label}</label>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-green focus:shadow-soft"
      />
    </div>
  );
}

function InfoRow({ icon: Icon, title, children }) {
  return (
    <div className="flex items-start gap-4 card-elevated p-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl gradient-brand text-white">
        <Icon size={18} />
      </span>

      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </div>
        <div className="mt-1 text-sm text-ink">{children}</div>
      </div>
    </div>
  );
}

export default Contact;