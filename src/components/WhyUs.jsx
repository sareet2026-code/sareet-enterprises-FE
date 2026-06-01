import {
  Award,
  Clock4,
  Globe2,
  BadgeIndianRupee,
  Handshake,
  Headphones,
} from "lucide-react";

const features = [
  { icon: Award, title: "Premium Quality Products", desc: "Tested batches, verified sources, consistent grades." },
  { icon: Clock4, title: "Timely Delivery", desc: "Reliable dispatch and tracked logistics." },
  { icon: Globe2, title: "Wide Distribution Network", desc: "Pan-India reach with strategic warehouses." },
  { icon: BadgeIndianRupee, title: "Competitive Pricing", desc: "Direct sourcing means better economics." },
  { icon: Handshake, title: "Trusted Partnerships", desc: "Long-term client relationships at the core." },
  { icon: Headphones, title: "Customer Support", desc: "Responsive technical and order support." },
];

function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10 gradient-soft" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <span className="text-2xl font-bold uppercase tracking-[0.2em] text-brand-blue md:text-3xl">
              Why Choose Us
            </span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              Built on <span className="gradient-text">trust, quality & scale</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Six pillars that make Sareet Enterprises the preferred chemical partner across
            multiple industries.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              data-reveal
              className="group flex items-start gap-5 card-elevated p-6 hover:[&]:card-elevated-hover"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-green/15 via-brand-blue/10 to-brand-orange/15 text-brand-blue transition group-hover:from-brand-green group-hover:via-brand-blue group-hover:to-brand-orange group-hover:text-white">
                <Icon size={24} />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyUs;