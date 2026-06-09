import { FlaskConical, Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[oklch(0.18_0.06_247)] text-white/80">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-green to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="grid size-10 place-items-center rounded-xl gradient-brand">
              <FlaskConical size={20} />
            </span>
            <span className="text-lg font-bold">Sareet Enterprises</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            A trusted supplier of industrial chemicals, solvents, acids and specialty products
            across India.
          </p>
          <div className="mt-5 flex gap-3">
  {[FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram].map((Icon, i) => (
    <a
      key={i}
      href="#"
      aria-label="social"
      className="grid size-9 place-items-center rounded-full bg-white/5 transition hover:gradient-brand hover:text-white"
    >
      <Icon size={16} />
    </a>
  ))}
</div>
        </div>

        <FooterCol
          title="Quick Links"
          links={[
            ["Home", "#home"],
            ["About Us", "#about"],
            ["Products", "#products"],
            ["Industries", "#industries"],
            ["Contact", "#contact"],
          ]}
        />

        <FooterCol
          title="Services"
          links={[
            ["Industrial Chemicals", "#"],
            ["Water Treatment", "#"],
            ["Solvents & Acids", "#"],
            ["Bulk Supply", "#"],
            ["Specialty Chemicals", "#"],
          ]}
        />

        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 text-brand-green" />
              <span>Unit - 1071, Tower A, sector 90 Noida - 201305 Uttar Pradesh</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-1 text-brand-green" />
              <span>+91 8796460810</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="mt-1 text-brand-green" />
              <span>info@sareetenterprises.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/60 md:flex-row">
          <div>© {new Date().getFullYear()} Sareet Enterprises. All rights reserved.</div>
          <div>Crafted with precision for industrial excellence.</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="font-semibold text-white">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} className="transition hover:text-brand-green">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Footer;