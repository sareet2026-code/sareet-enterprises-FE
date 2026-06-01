import {
  Beaker,
  Droplets,
  FlaskConical,
  Truck,
  Atom,
  Settings2,
} from "lucide-react";

const services = [
  { icon: Beaker, title: "Industrial Chemicals", desc: "Broad portfolio of high-purity industrial-grade chemicals." },
  { icon: Droplets, title: "Water Treatment Chemicals", desc: "ETP, STP and cooling tower treatment solutions." },
  { icon: FlaskConical, title: "Solvents & Acids", desc: "Reliable supply of solvents, mineral and organic acids." },
  { icon: Truck, title: "Bulk Chemical Supply", desc: "Bulk packaging, drums, IBCs and tanker dispatches." },
  { icon: Atom, title: "Specialty Chemicals", desc: "Custom and specialty grades for niche applications." },
  { icon: Settings2, title: "Industrial Solutions", desc: "Tailored sourcing and supply-chain support." },
];

function Services() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <span className="text-2xl font-bold uppercase tracking-[0.2em] text-brand-orange md:text-3xl">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Solutions <span className="gradient-text">engineered for industry</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            From single-drum orders to nationwide bulk supply, we serve every scale.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              data-reveal
              className="group relative overflow-hidden card-elevated p-7 hover:[&]:card-elevated-hover"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="absolute -right-10 -top-10 size-40 rounded-full gradient-brand opacity-0 blur-2xl transition group-hover:opacity-20" />
              <span className="inline-grid size-12 place-items-center rounded-xl gradient-brand text-white shadow-soft transition group-hover:scale-110">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
              <a
                href="#contact"
                className="mt-4 inline-block text-sm font-semibold text-brand-green transition group-hover:text-brand-blue"
              >
                Enquire now →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;