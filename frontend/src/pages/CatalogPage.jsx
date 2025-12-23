import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { Filter, X } from "lucide-react";

export default function CatalogPage({ products, categories, onProductClick }) {
  const { categoryId } = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(categoryId || "all");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    if (categoryId) {
      setSelectedCategory(categoryId);
    }
  }, [categoryId]);

  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((p) => p.category === selectedCategory)
      );
    }
  }, [selectedCategory, products]);

  const getCategoryName = (categoryId) => {
    if (categoryId === "all") return "Todos os Produtos";
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.name_pt : "Produtos";
  };

  return (
    <div
      className="min-h-screen bg-[#050505] pt-24"
      data-testid="catalog-page"
    >
      {/* Header */}
      <div className="container-custom py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-8">
          <Link to="/" className="text-[#666666] hover:text-[#D4AF37] transition-colors duration-300">
            Início
          </Link>
          <span className="text-[#666666]">/</span>
          <span className="text-[#D4AF37]">Catálogo</span>
          {selectedCategory !== "all" && (
            <>
              <span className="text-[#666666]">/</span>
              <span className="text-[#F5F5F5]">
                {getCategoryName(selectedCategory)}
              </span>
            </>
          )}
        </div>

        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4">
              Nossos Produtos
            </p>
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#F5F5F5]">
              {getCategoryName(selectedCategory)}
            </h1>
          </div>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 text-[#D4AF37] border border-[#D4AF37] px-4 py-2"
            data-testid="mobile-filter-button"
          >
            <Filter className="w-4 h-4" />
            Filtrar
          </button>
        </div>
      </div>

      <div className="container-custom pb-20">
        <div className="flex gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-32">
              <h3 className="font-['Playfair_Display'] text-xl text-[#F5F5F5] mb-6">
                Categorias
              </h3>
              <div className="gold-line mb-6" />
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`w-full text-left py-2 text-sm tracking-wide transition-colors duration-300 ${
                      selectedCategory === "all"
                        ? "text-[#D4AF37] border-l-2 border-[#D4AF37] pl-4"
                        : "text-[#999999] hover:text-[#F5F5F5] pl-4"
                    }`}
                    data-testid="filter-all"
                  >
                    Todos os Produtos
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category.id}>
                    <button
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left py-2 text-sm tracking-wide transition-colors duration-300 ${
                        selectedCategory === category.id
                          ? "text-[#D4AF37] border-l-2 border-[#D4AF37] pl-4"
                          : "text-[#999999] hover:text-[#F5F5F5] pl-4"
                      }`}
                      data-testid={`filter-${category.id}`}
                    >
                      {category.name_pt}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Mobile Filter Sidebar */}
          {isMobileFilterOpen && (
            <div
              className="lg:hidden fixed inset-0 z-50 bg-[#050505]/95 p-6"
              data-testid="mobile-filter-sidebar"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-['Playfair_Display'] text-xl text-[#F5F5F5]">
                  Filtrar por Categoria
                </h3>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="text-[#666666] hover:text-[#F5F5F5]"
                  data-testid="close-mobile-filter"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <ul className="space-y-4">
                <li>
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setIsMobileFilterOpen(false);
                    }}
                    className={`w-full text-left py-3 text-lg ${
                      selectedCategory === "all"
                        ? "text-[#D4AF37]"
                        : "text-[#999999]"
                    }`}
                  >
                    Todos os Produtos
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category.id}>
                    <button
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setIsMobileFilterOpen(false);
                      }}
                      className={`w-full text-left py-3 text-lg ${
                        selectedCategory === category.id
                          ? "text-[#D4AF37]"
                          : "text-[#999999]"
                      }`}
                    >
                      {category.name_pt}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-grow">
            <p className="text-[#666666] text-sm mb-8">
              {filteredProducts.length} produto(s) encontrado(s)
            </p>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={onProductClick}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-[#666666] text-lg">
                  Nenhum produto encontrado nesta categoria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
