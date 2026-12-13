import { useState } from "react";
import { FaLaptop, FaHeadphones, FaTv, FaMobileAlt, FaThLarge } from "react-icons/fa";
import { TbFridge } from "react-icons/tb";

import CategoryCard from "./CategoryCard";
import ProductCard from "./ProductCard";
import useProducts from "../../hooks/useProducts";

// value must match product.category in your database; label is what users see
const categories = [
  { value: "laptops", label: "Laptops", icon: FaLaptop },
  { value: "accessories", label: "Accessories", icon: FaHeadphones },
  { value: "mobile", label: "Mobiles", icon: FaMobileAlt },
  { value: "tv", label: "TVs", icon: FaTv },
  { value: "freeze", label: "Fridges", icon: TbFridge },
  { value: "others", label: "Others", icon: FaThLarge },
];

const Category = () => {
  const { products, loading, error } = useProducts();
  const [selected, setSelected] = useState<string | null>(null);

  const selectedLabel = categories.find((c) => c.value === selected)?.label;

  const filteredProducts = selected
    ? (products ?? []).filter((p) => p.category.toLowerCase() === selected)
    : [];

  // Clicking the active category again clears the filter
  const handleSelect = (value: string) => {
    setSelected((prev) => (prev === value ? null : value));
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="mb-5 text-2xl font-bold text-[#0f3d4a]">
        Browse by category
      </h2>

      <div className="grid grid-cols-3 gap-3 lg:grid-cols-6">
        {categories.map(({ value, label, icon }) => (
          <CategoryCard
            key={value}
            category={label}
            icon={icon}
            isActive={selected === value}
            func={() => handleSelect(value)}
          />
        ))}
      </div>

      {selected && (
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              {selectedLabel}
            </h3>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="text-sm font-medium text-[#1e697b] hover:underline"
            >
              Clear filter
            </button>
          </div>

          {loading ? (
            <p role="status" className="text-sm text-gray-500">
              Loading products...
            </p>
          ) : error ? (
            <p role="alert" className="text-sm text-red-600">
              Couldn't load products. Please refresh the page.
            </p>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl bg-[#f1f7f9] py-10 text-center text-sm text-gray-600">
              No {selectedLabel} available yet.
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default Category;
