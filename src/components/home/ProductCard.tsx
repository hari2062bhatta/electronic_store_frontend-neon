
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import type { IProduct } from "../../types/Product.Types";

interface ProductCardProps {
  product: IProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isAdded, setIsAdded] = useState(false);
  const navigate = useNavigate();

  const discountedPrice =
    product.price - (product.price * product.discount) / 100;

  return (
    <div className="group w-full overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div
        onClick={() => navigate(`/productdetails/${product.id}`)}
        className="relative flex h-36 cursor-pointer items-center justify-center bg-gray-50 p-3 sm:h-40"
      >
        {/* Discount Badge */}
        {product.discount > 0 && (
          <span className="absolute left-2 top-2 z-10 rounded-md bg-[#D95103] px-2 py-1 text-[10px] font-semibold text-white">
            -{product.discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          className="absolute right-2 top-2 z-10 rounded-full bg-white p-1.5 text-gray-500 shadow-sm transition hover:text-red-500"
          aria-label="Add to wishlist"
        >
          <CiHeart size={19} />
        </button>

        <img
          src={product.img}
          alt={product.product_name}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="p-3">

        {/* Product Name */}
        <h2
          onClick={() => navigate(`/productdetails/${product.id}`)}
          className="cursor-pointer truncate text-xs font-semibold text-gray-800 transition hover:text-[#0C6967] sm:text-sm"
          title={product.product_name}
        >
          {product.product_name}
        </h2>

        {/* Brand */}
        <p className="mt-1 truncate text-[11px] text-gray-400">
          {product.brand}
        </p>

        {/* Price */}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-[#0C6967]">
            Rs. {product.discount > 0
              ? discountedPrice.toFixed(0)
              : product.price}
          </span>

          {product.discount > 0 && (
            <span className="text-[10px] text-gray-400 line-through">
              Rs. {product.price}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div className="mt-2 flex items-center gap-1">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              product.stock > 0 ? "bg-green-500" : "bg-red-500"
            }`}
          />

          <span
            className={`text-[10px] font-medium ${
              product.stock > 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          disabled={product.stock <= 0}
          // onClick={() => addToCart(product.id)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0C6967] py-2 text-xs font-semibold text-white transition hover:bg-[#095452] disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <FaShoppingCart size={12} />
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;
