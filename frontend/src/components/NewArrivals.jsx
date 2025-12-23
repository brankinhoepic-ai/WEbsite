import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

export const NewArrivals = ({ products, onProductClick }) => {
  return (
    <section
      data-testid="new-arrivals-section"
      className="section-padding bg-[#050505]"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
              Recém Chegados
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#F5F5F5] mb-4">
              Novidades
            </h2>
            <div className="gold-line" />
          </div>
          <Link
            to="/catalogo"
            className="mt-6 md:mt-0 text-[#D4AF37] text-sm tracking-wider uppercase link-hover"
            data-testid="view-all-new"
          >
            Ver Todos →
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.slice(0, 4).map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={onProductClick}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
