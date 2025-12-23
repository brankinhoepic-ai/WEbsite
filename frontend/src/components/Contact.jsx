import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export const Contact = () => {
  const whatsappNumber = "5511999999999"; // Replace with actual number
  const whatsappMessage = encodeURIComponent(
    "Olá! Gostaria de saber mais sobre os produtos da King & Queen."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      content: "Av. Paulista, 1000 - São Paulo, SP",
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "(11) 99999-9999",
    },
    {
      icon: Mail,
      title: "Email",
      content: "contato@kingqueen.com.br",
    },
    {
      icon: Clock,
      title: "Horário",
      content: "Seg - Sex: 9h às 18h",
    },
  ];

  return (
    <section
      id="contato"
      data-testid="contact-section"
      className="section-padding bg-[#050505]"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Contact Info */}
          <div>
            <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
              Fale Conosco
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#F5F5F5] mb-6">
              Entre em Contato
            </h2>
            <div className="gold-line mb-8" />
            <p className="text-[#999999] text-lg leading-relaxed mb-10">
              Estamos sempre prontos para atender você. Entre em contato pelo
              WhatsApp para um atendimento personalizado e exclusivo.
            </p>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {contactInfo.map((item, index) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-4 bg-[#0A0A0A] border border-[#222222]"
                  data-testid={`contact-info-${index}`}
                >
                  <item.icon className="w-5 h-5 text-[#D4AF37] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-[#666666] text-xs uppercase tracking-wider mb-1">
                      {item.title}
                    </p>
                    <p className="text-[#F5F5F5] text-sm">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-[#20BD5A] transition-colors duration-300 whatsapp-pulse"
              data-testid="whatsapp-button"
            >
              <MessageCircle className="w-5 h-5" />
              Falar no WhatsApp
            </a>
          </div>

          {/* Right - Map/Image */}
          <div className="relative">
            <div className="aspect-square bg-[#111111] border border-[#222222] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
                alt="King & Queen Store"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8 bg-[#050505]/80 backdrop-blur-sm">
                  <p className="font-['Playfair_Display'] text-2xl text-[#D4AF37] mb-2">
                    King & Queen
                  </p>
                  <p className="text-[#999999] text-sm">
                    Atendimento Online
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative corner */}
            <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-[#D4AF37] hidden md:block" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-[#D4AF37] hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
