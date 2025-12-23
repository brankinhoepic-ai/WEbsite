import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export const Hero = () => {
  const scrollToCategories = () => {
    const element = document.getElementById("categorias");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1651633807520-bf93b8d37815?w=1920&q=80"
          alt="Luxury accessories"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom pt-32 pb-20">
        <div className="max-w-2xl">
          <p
            className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-6 animate-fade-in-up"
            style={{ opacity: 0, animationDelay: "0.1s", animationFillMode: "forwards" }}
          >
            Coleção Exclusiva
          </p>
          <h1
            className="font-['Playfair_Display'] text-5xl md:text-7xl font-bold text-[#F5F5F5] leading-tight mb-6 animate-fade-in-up"
            style={{ opacity: 0, animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            Elegância que{" "}
            <span className="text-gold-gradient">Define</span>
            <br />
            Você
          </h1>
          <p
            className="text-[#999999] text-lg md:text-xl leading-relaxed mb-10 max-w-lg animate-fade-in-up"
            style={{ opacity: 0, animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            Descubra nossa seleção premium de carteiras, relógios, bolsas e
            acessórios que combinam sofisticação e qualidade artesanal.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
            style={{ opacity: 0, animationDelay: "0.4s", animationFillMode: "forwards" }}
          >
            <Link
              to="/catalogo"
              className="btn-primary text-center"
              data-testid="hero-cta-catalog"
            >
              Ver Catálogo
            </Link>
            <button
              onClick={scrollToCategories}
              className="btn-outline text-center"
              data-testid="hero-cta-explore"
            >
              Explorar
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToCategories}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#D4AF37] animate-bounce cursor-pointer"
        aria-label="Scroll down"
        data-testid="scroll-indicator"
      >
        <ChevronDown className="w-8 h-8" />
      </button>

      {/* Decorative element */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 hidden lg:block">
        <div className="w-px h-40 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
