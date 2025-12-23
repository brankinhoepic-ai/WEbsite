import { Award, Shield, Gem, Truck } from "lucide-react";

export const About = () => {
  const features = [
    {
      icon: Gem,
      title: "Qualidade Premium",
      description: "Materiais selecionados e acabamento impecável em cada peça.",
    },
    {
      icon: Shield,
      title: "Garantia Vitalícia",
      description: "Confiança total em nossos produtos com garantia estendida.",
    },
    {
      icon: Award,
      title: "Design Exclusivo",
      description: "Peças únicas que refletem elegância e sofisticação.",
    },
    {
      icon: Truck,
      title: "Entrega Segura",
      description: "Embalagem especial e envio rastreado para todo Brasil.",
    },
  ];

  return (
    <section
      id="sobre"
      data-testid="about-section"
      className="section-padding bg-[#0A0A0A] relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
        <div className="w-full h-full bg-gradient-to-l from-[#D4AF37] to-transparent" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
              Nossa História
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#F5F5F5] mb-6">
              King & Queen
            </h2>
            <div className="gold-line mb-8" />
            <p className="text-[#999999] text-lg leading-relaxed mb-6">
              Desde nossa fundação, a King & Queen tem se dedicado a oferecer
              acessórios de moda que combinam elegância atemporal com qualidade
              excepcional. Cada peça é cuidadosamente selecionada para atender
              aos padrões mais exigentes.
            </p>
            <p className="text-[#999999] text-lg leading-relaxed mb-10">
              Nossa missão é proporcionar a experiência de luxo acessível,
              trazendo o melhor em carteiras, relógios, bolsas e acessórios
              para homens e mulheres que valorizam o bom gosto.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div className="border-l border-[#D4AF37] pl-4">
                <p className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#D4AF37] font-bold">
                  500+
                </p>
                <p className="text-[#666666] text-sm uppercase tracking-wider mt-1">
                  Clientes
                </p>
              </div>
              <div className="border-l border-[#D4AF37] pl-4">
                <p className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#D4AF37] font-bold">
                  100%
                </p>
                <p className="text-[#666666] text-sm uppercase tracking-wider mt-1">
                  Satisfação
                </p>
              </div>
              <div className="border-l border-[#D4AF37] pl-4">
                <p className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#D4AF37] font-bold">
                  5★
                </p>
                <p className="text-[#666666] text-sm uppercase tracking-wider mt-1">
                  Avaliação
                </p>
              </div>
            </div>
          </div>

          {/* Right - Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-6 bg-[#111111] border border-[#222222] hover:border-[#D4AF37] transition-colors duration-300 animate-fade-in-up"
                style={{
                  opacity: 0,
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: "forwards",
                }}
                data-testid={`feature-${index}`}
              >
                <feature.icon className="w-10 h-10 text-[#D4AF37] mb-4" />
                <h3 className="font-['Playfair_Display'] text-xl text-[#F5F5F5] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
