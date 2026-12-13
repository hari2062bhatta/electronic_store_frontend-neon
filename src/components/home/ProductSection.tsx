import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import useProducts from "../../hooks/useProducts";
import ProductCard from "./ProductCard";

const INITIAL_COUNT = 4;
const GRID = "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4";

const ProductSection = () => {
  const { loading, error, products } = useProducts();
  const [viewAll, setViewAll] = useState(false);

  const displayedProducts = viewAll
    ? products
    : products.slice(0, INITIAL_COUNT);

  return (
    <section id="products" className="scroll-mt-20 bg-[#f1f7f9] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0f3d4a] sm:text-3xl">
              Popular products
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Our most-loved electronics and accessories.
            </p>
          </div>

          {!loading && !error && products.length > 0 && (
            <p className="shrink-0 text-sm text-gray-500">
              {displayedProducts.length} of {products.length}
            </p>
          )}
        </div>

        {loading ? (
          <div role="status" aria-label="Loading products" className={GRID}>
            {Array.from({ length: INITIAL_COUNT }, (_, i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-2xl bg-white motion-reduce:animate-none"
              />
            ))}
          </div>
        ) : error ? (
          <p role="alert" className="rounded-2xl bg-white py-12 text-center text-sm text-red-600">
            Couldn't load products. Please refresh the page.
          </p>
        ) : products.length === 0 ? (
          <p className="rounded-2xl bg-white py-12 text-center text-sm text-gray-600">
            No products available yet. Please check back later.
          </p>
        ) : (
          <div className={GRID}>
            {displayedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}

        {/* View all */}
        {!loading && !error && products.length > INITIAL_COUNT && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setViewAll((prev) => !prev)}
              aria-expanded={viewAll}
              className="group flex items-center gap-2 rounded-full bg-[#D95103] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#b94502] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95103]"
            >
              {viewAll ? "Show less" : "View all products"}
              <FaArrowRight
                size={13}
                className={`transition-transform ${
                  viewAll ? "-rotate-90" : "group-hover:translate-x-1"
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
