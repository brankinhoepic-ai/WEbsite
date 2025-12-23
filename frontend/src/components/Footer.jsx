import { Link } from "react-router-dom";
import { Crown, Instagram, Facebook } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navegacao: [
      { name: "Início", path: "/" },
      { name: "Catálogo", path: "/catalogo" },
      { name: "Sobre", path: "/#sobre" },
      { name: "Contato", path: "/#contato" },
    ],
    categorias: [
      { name: "Carteiras Masculinas", path: "/catalogo/wallet_men" },
      { name: "Carteiras Femininas", path: "/catalogo/wallet_women" },
      { name: "Relógios", path: "/catalogo/watch" },
      { name: "Bolsas", path: "/catalogo/handbag" },
      { name: "Pulseiras", path: "/catalogo/bracelet" },
    ],
  };

  return (
    <footer
      data-testid="footer"
      className="bg-[#0A0A0A] border-t border-[#222222]"
    >
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <Crown className="w-8 h-8 text-[#D4AF37]" />
              <span className="font-['Playfair_Display'] text-2xl font-bold text-[#F5F5F5]">
                King <span className="text-[#D4AF37]">&</span> Queen
              </span>
            </Link>
            <p className="text-[#666666] text-sm leading-relaxed mb-6">
              Elegância e sofisticação em cada detalhe. Acessórios premium para
              quem valoriza qualidade e estilo.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#333333] flex items-center justify-center text-[#666666] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors duration-300"
                data-testid="social-instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#333333] flex items-center justify-center text-[#666666] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors duration-300"
                data-testid="social-facebook"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg text-[#F5F5F5] mb-6">
              Navegação
            </h4>
            <ul className="space-y-3">
              {footerLinks.navegacao.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-[#666666] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg text-[#F5F5F5] mb-6">
              Categorias
            </h4>
            <ul className="space-y-3">
              {footerLinks.categorias.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-[#666666] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg text-[#F5F5F5] mb-6">
              Newsletter
            </h4>
            <p className="text-[#666666] text-sm mb-4">
              Receba novidades e ofertas exclusivas.
            </p>
            <form className="flex flex-col gap-3" data-testid="newsletter-form">
              <input
                type="email"
                placeholder="Seu email"
                className="bg-[#111111] border border-[#333333] px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-[#666666] focus:outline-none focus:border-[#D4AF37] transition-colors duration-300"
                data-testid="newsletter-input"
              />
              <button
                type="submit"
                className="bg-[#D4AF37] text-[#050505] px-4 py-3 text-sm font-bold uppercase tracking-wider hover:bg-[#C5A059] transition-colors duration-300"
                data-testid="newsletter-submit"
              >
                Inscrever
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#222222]">
        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#666666] text-sm">
            © {currentYear} King & Queen. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <span className="text-[#666666] text-sm hover:text-[#D4AF37] cursor-pointer transition-colors duration-300">
              Termos de Uso
            </span>
            <span className="text-[#666666] text-sm hover:text-[#D4AF37] cursor-pointer transition-colors duration-300">
              Privacidade
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
