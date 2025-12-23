import { X, MessageCircle, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";

export const ProductModal = ({ product, isOpen, onClose }) => {
  if (!product) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  const getCategoryName = (category) => {
    const names = {
      wallet_men: "Carteira Masculina",
      wallet_women: "Carteira Feminina",
      card_holder: "Porta Cartão",
      watch: "Relógio",
      handbag: "Bolsa",
      bracelet: "Pulseira",
    };
    return names[category] || category;
  };

  const whatsappNumber = "5511999999999";
  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no produto: ${product.name_pt} - ${formatPrice(product.price)}`
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-4xl bg-[#0A0A0A] border border-[#333333] p-0 overflow-hidden"
        data-testid="product-modal"
      >
        <DialogTitle className="sr-only">{product.name_pt}</DialogTitle>
        <DialogDescription className="sr-only">{product.description_pt}</DialogDescription>
        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square">
            <img
              src={product.image_url}
              alt={product.name_pt}
              className="w-full h-full object-cover"
            />
            {product.is_new && (
              <div className="absolute top-4 left-4 badge-new">Novo</div>
            )}
            {product.original_price && (
              <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#050505] px-3 py-1 text-xs font-bold uppercase">
                Oferta
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-8 flex flex-col">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#666666] hover:text-[#F5F5F5] transition-colors duration-300 z-10"
              data-testid="modal-close-button"
              aria-label="Fechar"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Category */}
            <p className="text-[#D4AF37] text-xs tracking-[0.2em] uppercase mb-4">
              {getCategoryName(product.category)}
            </p>

            {/* Title */}
            <h2 className="font-['Playfair_Display'] text-3xl text-[#F5F5F5] mb-4">
              {product.name_pt}
            </h2>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[#D4AF37] text-3xl font-bold">
                {formatPrice(product.price)}
              </span>
              {product.original_price && (
                <span className="text-[#666666] text-lg line-through">
                  {formatPrice(product.original_price)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-[#999999] leading-relaxed mb-8 flex-grow">
              {product.description_pt}
            </p>

            {/* Features */}
            <div className="mb-8 space-y-3">
              <div className="flex items-center gap-3 text-[#666666] text-sm">
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                <span>Material premium de alta qualidade</span>
              </div>
              <div className="flex items-center gap-3 text-[#666666] text-sm">
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                <span>Garantia de satisfação</span>
              </div>
              <div className="flex items-center gap-3 text-[#666666] text-sm">
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                <span>Entrega para todo Brasil</span>
              </div>
            </div>

            {/* CTA */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-[#20BD5A] transition-colors duration-300"
              data-testid="modal-whatsapp-button"
            >
              <MessageCircle className="w-5 h-5" />
              Comprar via WhatsApp
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;
