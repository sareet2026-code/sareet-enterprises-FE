import { useEffect, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Rakesh Mehta",
    role: "Procurement Head, PharmaCorp",
    text: "Sareet Enterprises has been our go-to supplier for solvents and acids. Their consistency in quality and timely deliveries are unmatched.",
    rating: 5,
  },
  {
    name: "Anita Sharma",
    role: "Plant Manager, AquaPure",
    text: "Their water treatment chemicals significantly improved our ETP performance. Very responsive and knowledgeable team.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Director, TextileWorks",
    text: "Reliable bulk supply at competitive prices. Sareet has become an extension of our procurement team.",
    rating: 5,
  },
];

function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % reviews.length), 6000);
    return () => clearInterval(id);
  }, []);

  const r = reviews[i];

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center" data-reveal>
          <span className="text-2xl font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Testimonials
          </span>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Trusted by <span className="gradient-text">industry leaders</span>
          </h2>
        </div>

        <div className="relative mt-14" data-reveal>
          <div className="card-elevated relative overflow-hidden p-10 md:p-14">
            <Quote className="absolute -right-4 -top-4 size-32 text-brand-green/10" />
            <div className="flex gap-1">
              {Array.from({ length: r.rating }).map((_, k) => (
                <Star key={k} className="size-5 fill-brand-orange text-brand-orange" />
              ))}
            </div>
            <p className="mt-6 text-xl leading-relaxed text-ink md:text-2xl">"{r.text}"</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="grid size-12 place-items-center rounded-full gradient-brand text-lg font-bold text-white">
                {r.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold">{r.name}</div>
                <div className="text-sm text-muted-foreground">{r.role}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              aria-label="Previous"
              onClick={() => setI((v) => (v - 1 + reviews.length) % reviews.length)}
              className="grid size-10 place-items-center rounded-full border border-border bg-white text-ink transition hover:gradient-brand hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>
            {reviews.map((_, k) => (
              <button
                key={k}
                aria-label={`Slide ${k + 1}`}
                onClick={() => setI(k)}
                className={`h-2 rounded-full transition-all ${
                  k === i ? "w-8 gradient-brand" : "w-2 bg-border"
                }`}
              />
            ))}
            <button
              aria-label="Next"
              onClick={() => setI((v) => (v + 1) % reviews.length)}
              className="grid size-10 place-items-center rounded-full border border-border bg-white text-ink transition hover:gradient-brand hover:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;