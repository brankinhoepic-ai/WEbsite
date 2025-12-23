import { Link } from "react-router-dom";

export const Categories = ({ categories }) => {
  return (
    <section
      id="categorias"
      data-testid="categories-section"
      className="section-padding bg-[#050505]"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
            Navegue por
          </p>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#F5F5F5] mb-4">
            Categorias
          </h2>
          <div className="gold-line" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/catalogo/${category.id}`}
              className="group relative aspect-square overflow-hidden product-card animate-fade-in-up"
              style={{
                opacity: 0,
                animationDelay: `${index * 0.1}s`,
                animationFillMode: "forwards",
              }}
              data-testid={`category-card-${category.id}`}
            >
              {/* Image */}
              <div className="absolute inset-0 image-zoom">
                <img
                  src={category.image_url}
                  alt={category.name_pt}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-['Playfair_Display'] text-xl md:text-2xl font-medium text-[#F5F5F5] mb-2">
                  {category.name_pt}
                </h3>
                <p className="text-[#D4AF37] text-sm tracking-wider uppercase group-hover:tracking-widest transition-all duration-300">
                  {category.product_count} produtos
                </p>
              </div>

              {/* Hover border effect */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#D4AF37] transition-colors duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
