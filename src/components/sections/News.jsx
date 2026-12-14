import { Building2 } from "lucide-react";
import { Reveal } from "../site/Motion";
import { NEWS } from "@/data/caratcloud";

// Latest company news
export const News = () => (
  <section id="news" className="section" data-testid="news-section">
    <Reveal>
      <div className="relative overflow-hidden rounded-[2rem] bg-navy p-8 text-white sm:p-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.35),transparent_65%)]" />
        <p className="relative flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F4E3B0]"><Building2 className="h-4 w-4" />{NEWS.eyebrow}</p>
        <h2 className="relative mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{NEWS.title}</h2>
        <p className="relative mt-3 max-w-2xl text-base leading-relaxed text-[#D5DBE6] md:text-lg">{NEWS.text}</p>
      </div>
    </Reveal>
  </section>
);
