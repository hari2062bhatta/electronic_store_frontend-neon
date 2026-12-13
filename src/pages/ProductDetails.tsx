import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCheck, FaShoppingCart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { authContext } from "../context/AuthContext";
import type { IProduct } from "../types/Product.Types";
import { cartContext } from "../context/CartContext";


interface ProductCardProps {
  product: IProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { user } = useContext(authContext)!;
  const {addCart,getCarts}=useContext(cartContext)!
  const navigate = useNavigate();
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const hasDiscount = product.discount > 0;
  const inStock = product.stock > 0;
  const finalPrice = Math.round(
    product.price - (product.price * product.discount) / 100
  );
  const productUrl = `/productdetails/${product.id}`;

  const handleAddToCart = async () => {
    if (!user?.email) {
      navigate("/login");
      return;
    }

    setIsAdding(true);
    try {
      await addCart(product.id.toString());
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
      await getCarts()
    } catch (err) {
      console.error("Add to cart failed:", err);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:shadow-lg">
      {/* Image */}
      <Link to={productUrl} className="block h-32 bg-gray-50 p-3 sm:h-40">
        <img
          src={product.img}
          alt={product.product_name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
        />
      </Link>

      {hasDiscount && (
        <span className="absolute left-2 top-2 rounded-full bg-[#D95103] px-2 py-0.5 text-[11px] font-bold text-white">
          -{product.discount}%
        </span>
      )}

      {/* Wishlist: connect your wishlist action here */}
      <button
        type="button"
        aria-label="Add to wishlist"
        className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-gray-600 shadow-sm transition hover:text-red-500"
      >
        <CiHeart size={18} />
      </button>

      {/* Details */}
      <div className="flex flex-1 flex-col p-3">
        <p className="truncate text-xs text-gray-500">{product.brand}</p>

        <h3 className="mt-0.5 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-gray-900">
          <Link to={productUrl} className="hover:text-[#1e697b]">
            {product.product_name}
          </Link>
        </h3>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-base font-bold text-[#0f3d4a]">
            Rs. {finalPrice.toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              Rs. {product.price.toLocaleString()}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!inStock || isAdding}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#1e697b] py-2 text-xs font-semibold text-white transition hover:bg-[#0f3d4a] disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {isAdded ? <FaCheck size={11} /> : <FaShoppingCart size={11} />}
          {!inStock
            ? "Out of stock"
            : isAdding
              ? "Adding..."
              : isAdded
                ? "Added"
                : "Add to cart"}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
