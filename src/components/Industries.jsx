import pharma from "@/assets/industry-pharma.jpg";
import water from "@/assets/industry-water.jpg";
import textile from "@/assets/industry-textile.jpg";
import food from "@/assets/industry-food.jpg";
import petro from "@/assets/industry-petro.jpg";
import mfg from "@/assets/industry-mfg.jpg";

const industries = [
  { img: pharma, title: "Pharmaceuticals" },
  { img: water, title: "Water Treatment" },
  { img: textile, title: "Textile" },
  { img: food, title: "Food Processing" },
  { img: petro, title: "Petrochemical" },
  { img: mfg, title: "Manufacturing" },
];

function Industries() {
  return (
    <section id="industries" className="relative py-24 md:py-32">
      <div className="absolute inset-0 -z-10 gradient-soft" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <span className="text-2xl font-semibold uppercase tracking-[0.2em] text-brand-orange">
            Industries We Serve
          </span>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Powering <span className="gradient-text">essential industries</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((it) => (
            <div key={it.title} data-reveal className="group relative overflow-hidden rounded-3xl shadow-soft">
              <img
                src={it.img}
                alt={it.title}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/90 via-brand-blue/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-xl font-semibold text-white">{it.title}</h3>
                <div className="mt-2 h-1 w-10 rounded-full gradient-brand transition-all duration-500 group-hover:w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Industries;