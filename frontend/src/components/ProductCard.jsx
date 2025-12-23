import { Eye } from "lucide-react";

export const ProductCard = ({ product, onClick, index = 0 }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  return (
    <div
      className="product-card group cursor-pointer animate-fade-in-up"
      onClick={() => onClick(product)}
      style={{
        opacity: 0,
        animationDelay: `${index * 0.1}s`,
        animationFillMode: "forwards",
      }}
      data-testid={`product-card-${product.id}`}
    >
      {/* Image Container */}
      <div className="relative aspect-square image-zoom">
        <img
          src={product.image_url}
          alt={product.name_pt}
          className="w-full h-full object-cover"
        />

        {/* New Badge */}
        {product.is_new && (
          <div className="absolute top-4 left-4 badge-new" data-testid="new-badge">
            Novo
          </div>
        )}

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-[#050505]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            className="flex items-center gap-2 text-[#D4AF37] border border-[#D4AF37] px-6 py-3 uppercase text-sm tracking-wider hover:bg-[#D4AF37] hover:text-[#050505] transition-colors duration-300"
            data-testid={`quick-view-${product.id}`}
          >
            <Eye className="w-4 h-4" />
            Ver Detalhes
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <p className="text-[#666666] text-xs tracking-widest uppercase mb-2">
          {getCategoryName(product.category)}
        </p>
        <h3 className="font-['Playfair_Display'] text-lg text-[#F5F5F5] mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
          {product.name_pt}
        </h3>
        <div className="flex items-center gap-3">
          <span className="price-tag text-lg">{formatPrice(product.price)}</span>
          {product.original_price && (
            <span className="price-original">
              {formatPrice(product.original_price)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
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

export default ProductCard;
