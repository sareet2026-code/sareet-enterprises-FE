import aboutImg from "@/assets/about-facility.jpg";
import { CheckCircle2 } from "lucide-react";

const stats = [
  { n: "20+", l: "Years Experience" },
  { n: "500+", l: "Clients Served" },
  { n: "100+", l: "Products" },
  { n: "Pan India", l: "Distribution" },
];

function About() {
  return (
    <section id="about" className="relative gradient-soft py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div className="relative" data-reveal>
          <div className="absolute -inset-4 -z-10 rounded-[2rem] gradient-brand opacity-20 blur-2xl" />
          <img
            src={aboutImg}
            alt="Modern chemical manufacturing facility"
            width={1280}
            height={960}
            loading="lazy"
            className="rounded-3xl object-cover shadow-soft"
          />
          <div className="absolute -bottom-8 -right-4 hidden w-56 rounded-2xl card-elevated p-5 md:block">
            <div className="text-3xl font-bold gradient-text">ISO</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Certified quality & safety standards
            </div>
          </div>
        </div>

        <div data-reveal>
          <span className="text-2xl font-bold uppercase tracking-[0.2em] text-brand-green md:text-3xl">
            Who We Are
          </span>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
            A reliable partner for{" "}
            <span className="gradient-text">industrial chemistry</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            Sareet Enterprises is a growing and customer-focused company dedicated to providing quality products and professional services to clients across various sectors. Since our establishment, we have consistently worked towards maintaining high standards of quality, trust, and efficiency.
            <br />
            <br />
            Our company believes in creating long-term business relationships through transparency, commitment, and reliable support. With a team of experienced professionals, we ensure every project and service is handled with complete dedication and attention to detail.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Strict quality assurance",
              "Pan-India logistics",
              "Bulk & custom orders",
              "Dedicated client support",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-ink/80">
                <CheckCircle2 className="size-5 text-brand-green" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="card-elevated p-4 text-center hover:[&]:card-elevated-hover">
                <div className="text-2xl font-bold gradient-text">{s.n}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;