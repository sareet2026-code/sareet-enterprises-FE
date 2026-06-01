import acetic from "@/assets/product-acetic.jpg";
import hydrolicacid from "@/assets/hydrochloric acid.jpeg";
import caustic from "@/assets/causticsodafalkes.jpeg";
import sulphuric from "@/assets/product-sulphuric.jpg";
import hypo from "@/assets/product-hypo.jpg";
import solvents from "@/assets/product-solvents.jpg";
import specialty from "@/assets/product-specialty.jpg";
import hydrogenparaoxide from "@/assets/hydrogen peroxide.jpeg";
import sodiumsulphate from "@/assets/sodium sulphate.jpeg";
import stablebleachpowder from "@/assets/stable bleaching powder.jpeg";
import phosphoricacid from "@/assets/phosphoric acid.jpeg";
import liquidchloride from "@/assets/liquid chlorine.jpeg";
import polyaluminium from "@/assets/ployAluminiumChloridePowder.jpeg";
import { ArrowUpRight, Plus, Minus, ArrowRight } from "lucide-react";
import { useState } from "react";

const products = [
  { img: caustic, title: "Caustic Soda Flakes", desc: "High-purity NaOH flakes for industrial processing." },
 // { img: acetic, title: "Acetic Acid", desc: "Glacial acetic acid, technical & food grade." },
  { img: liquidchloride, title: "Liquid Chlorine", desc: "Industrial-grade liquid chlorine in cylinders & tonners." },
  { img: hydrogenparaoxide, title: "Hydrogen Peroxide", desc: "50% strength, food and technical grade." },
  //{ img: solvents, title: "MDC (Methylene Dichloride)", desc: "High-purity solvent for pharma and paints." },
  { img: polyaluminium, title: "PAC (Poly Aluminium Chloride)", desc: "Powder & liquid coagulant for water treatment." },
  { img: phosphoricacid, title: "Phosphoric Acid", desc: "Food, technical & fertilizer grade phosphoric acid." },
  { img: stablebleachpowder, title: "SBP (Stable Bleaching Powder)", desc: "Calcium hypochlorite for disinfection & bleaching." },
  { img: caustic, title: "Soda Ash", desc: "Dense & light grade sodium carbonate." },
  { img: sodiumsulphate, title: "Sodium Sulphate", desc: "Anhydrous Glauber salt for detergents & textiles." },
 // { img: hypo, title: "Sodium Hypochlorite", desc: "Industrial bleaching and disinfection chemical." },
  { img: hydrolicacid, title: "HCL (Hydrochloric Acid)", desc: "Commercial-grade HCl in multiple concentrations." },
  { img: sulphuric, title: "Sulphuric Acid", desc: "98% concentrated, technical & battery grade." },
  { img: solvents, title: "Industrial Solvents", desc: "Aromatic, aliphatic & oxygenated solvents." },
  { img: specialty, title: "Specialty Chemicals", desc: "Custom formulations for niche industries." },
];

function Products() {
  const [showAll, setShowAll] = useState(false);
  const INITIAL = 6;
  const visible = showAll ? products : products.slice(0, INITIAL);

  return (
    <section id="products" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <span className="text-2xl font-semibold uppercase tracking-[0.2em] text-brand-green">
            Our Products
          </span>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            A curated <span className="gradient-text">chemical portfolio</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Industrial-grade chemicals supplied with verified COAs and reliable logistics.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <article
              key={p.title}
              data-reveal
              style={{ animationDelay: `${(i % INITIAL) * 100}ms` }}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card shadow-soft transition-all duration-500 ease-out animate-fade-up md:animate-tilt hover:-translate-y-2 hover:border-brand-green/40 hover:shadow-glow active:scale-[0.98]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface rounded-t-2xl">
                <img
                  src={p.img}
                  alt={p.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-110 group-hover:rotate-1"
                />

                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div
                    className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shine"
                    style={{ animationDelay: `${i * 400}ms` }}
                  />
                </div>

                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-blue shadow-soft animate-fade-in">
                  <span className="size-1.5 rounded-full bg-brand-green animate-pulse" />
                  In Stock
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/85 via-brand-blue/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <a
                  href="#contact"
                  className="absolute bottom-4 right-4 inline-flex translate-y-3 items-center gap-1 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-brand-blue opacity-0 shadow-soft transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  Read More <ArrowUpRight size={14} className="transition group-hover:rotate-45" />
                </a>
              </div>

              <div className="relative p-6">
                <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-brand-green">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <a
                  href="#contact"
                  className="story-link mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green transition-colors hover:text-brand-blue"
                >
                  Read More
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    style={{ animation: "float 2.4s ease-in-out infinite" }}
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        {products.length > INITIAL && (
          <div className="mt-12 flex justify-center" data-reveal>
            <button
              onClick={() => setShowAll((v) => !v)}
              className="group inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              {showAll ? (
                <>
                  Show Less
                  <Minus size={16} className="transition-transform duration-300 group-hover:rotate-180" />
                </>
              ) : (
                <>
                  View All Products
                  <Plus size={16} className="transition-transform duration-300 group-hover:rotate-90" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Products;