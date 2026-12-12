
import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import useProducts from "../../hooks/useProducts";
import ProductCard from "./ProductCard";

const ProductSection = () => {
  const { loading, error, products } = useProducts();
  const [viewAll, setViewAll] = useState(false);

  const displayedProducts = viewAll
    ? products
    : products.slice(0, 4);

  if (loading) {
    return (
      <div className="py-16 text-center text-gray-500">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-16 text-center text-red-500">
        Something went wrong. Please try again.
      </div>
    );
  }

  return (
    <section className="bg-blue-200 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-orange-500">
              Our Collection
            </p>

            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Popular <span className="text-orange-500">Products</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Explore our most popular electronics and accessories.
            </p>
          </div>

          <div className="hidden rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-600 shadow-sm sm:block">
            {products.length} Products Available
          </div>
        </div>

        {/* Product Grid */}
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {displayedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white py-16 text-center shadow-sm">
            <p className="text-lg font-semibold text-gray-700">
              No products available
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Please check back later.
            </p>
          </div>
        )}

        {/* View All Button */}
        {products.length > 4 && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setViewAll(!viewAll)}
              className="group flex items-center gap-3 rounded-lg bg-orange-500 px-7 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg"
            >
              {viewAll ? "Show Less" : "View All Products"}

              <FaArrowRight
                className={`transition-transform duration-300 ${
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
