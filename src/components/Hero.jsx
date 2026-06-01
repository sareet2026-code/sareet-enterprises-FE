import heroImg from "@/assets/hero-plant.jpg";
import { ArrowRight, Atom, Droplets, FlaskRound, Hexagon } from "lucide-react";

function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden">
      <img
        src={heroImg}
        alt="Industrial chemical plant at golden hour"
        width={1920}
        height={1080}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-[oklch(0.16_0.05_247)/0.78]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[oklch(0.14_0.05_247)/0.92] via-[oklch(0.18_0.06_247)/0.7] to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[oklch(0.14_0.05_247)/0.9] via-transparent to-[oklch(0.14_0.05_247)/0.5]" />

      <Hexagon className="pointer-events-none absolute left-[4%] top-[18%] -z-10 hidden size-20 text-white/8 animate-float lg:block" strokeWidth={1} />
      <Atom className="pointer-events-none absolute right-[6%] top-[14%] -z-10 hidden size-24 text-brand-green/25 animate-float-slow lg:block" strokeWidth={1} />
      <Droplets className="pointer-events-none absolute left-[6%] bottom-[14%] -z-10 hidden size-16 text-brand-orange/25 animate-float lg:block" strokeWidth={1} />
      <FlaskRound className="pointer-events-none absolute right-[6%] bottom-[18%] -z-10 hidden size-20 text-white/10 animate-float-slow lg:block" strokeWidth={1} />

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-5 pb-20 pt-28 sm:px-6 md:pt-32">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-[11px] font-medium tracking-wide text-white animate-fade-in sm:text-xs">
          <span className="size-2 rounded-full bg-brand-green animate-pulse" />
          Trusted Pan-India Chemical Supplier
        </span>

        <h1
          className="max-w-4xl text-balance text-4xl font-bold leading-[1.08] text-white animate-fade-up sm:text-5xl md:text-6xl lg:text-7xl"
          style={{ textShadow: "0 2px 24px rgba(0,0,0,0.55)" }}
        >
          Trusted Industrial{" "}
          <span className="bg-gradient-to-r from-brand-green via-white to-brand-orange bg-clip-text text-transparent">
            Chemical Solutions
          </span>
        </h1>

        <p
          className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 animate-fade-up sm:mt-6 sm:text-lg md:text-xl"
          style={{ animationDelay: "120ms", textShadow: "0 1px 12px rgba(0,0,0,0.5)" }}
        >
          Delivering high-quality industrial chemicals and bulk solutions across multiple
          industries with reliability, precision, and excellence.
        </p>

        <div
          className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up sm:gap-4 md:mt-10"
          style={{ animationDelay: "220ms" }}
        >
          <a
            href="#products"
            className="group inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 sm:px-7 sm:py-3.5"
          >
            Explore Products
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:px-7 sm:py-3.5"
          >
            Contact Us
          </a>
        </div>

        <div className="mt-12 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 md:mt-16">
          {[
            ["20+", "Years"],
            ["500+", "Clients"],
            ["100+", "Products"],
            ["Pan India", "Supply"],
          ].map(([n, l]) => (
            <div
              key={l}
              className="rounded-2xl border border-white/15 bg-[oklch(0.18_0.06_247)/0.55] p-4 text-white backdrop-blur-md animate-fade-up"
              style={{ animationDelay: "320ms" }}
            >
              <div className="text-xl font-bold sm:text-2xl">{n}</div>
              <div className="text-[10px] uppercase tracking-wider text-white/80 sm:text-xs">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}

export default Hero;