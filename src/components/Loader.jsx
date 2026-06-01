import { useEffect, useState } from "react";
import { FlaskConical } from "lucide-react";

function Loader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-500 ${
        gone ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-16 place-items-center rounded-2xl gradient-brand text-white shadow-glow animate-float">
          <FlaskConical size={28} />
        </div>
        <div className="text-sm font-semibold tracking-widest text-muted-foreground">
          SAREET ENTERPRISES
        </div>
      </div>
    </div>
  );
}

export default Loader;