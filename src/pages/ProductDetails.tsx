import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { FaShoppingCart, FaArrowLeft, FaMinus, FaPlus } from "react-icons/fa";
import { MdInventory2 } from "react-icons/md";
import useProduct from "../hooks/useProducts";
import type { IProduct } from "../types/Product.Types";

const ProductDetails = () => {
  const { loading, error, products } = useProduct();
  const { id } = useParams();
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);

  const product: IProduct | undefined = products?.find(
    (item: IProduct) => item.id === Number(id)
  );

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center px-4">
        <p className="animate-pulse text-gray-500">Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-20 text-center text-red-500">
        Unable to load product. Please try again.
      </div>
    );
  }

  if (!product) {
    return (
      <div className="px-4 py-20 text-center">
        <h2 className="text-xl font-bold sm:text-2xl">Product not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-5 py-2 text-blue-600 hover:underline"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const discountedPrice =
    product.price - (product.price * product.discount) / 100;

  return (
    <section className="min-h-screen bg-gray-50 px-3 py-4 sm:px-6 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-md sm:max-w-xl md:max-w-6xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-3 flex items-center gap-2 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 sm:mb-5"
        >
          <FaArrowLeft />
          Back
        </button>

        <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-2">
          {/* Product Image */}
          <div className="relative flex min-w-0 items-center justify-center bg-white p-4 pt-14 sm:p-8 sm:pt-16 md:pt-8 lg:min-h-[500px]">
            {product.discount > 0 && (
              <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-3 py-1.5 text-xs font-bold text-white sm:left-6 sm:top-6 sm:px-4 sm:py-2">
                {product.discount}% OFF
              </span>
            )}

            <img
              src={product.img}
              alt={product.product_name}
              className="h-56 w-full object-contain transition duration-500 sm:h-80 md:h-96 md:hover:scale-105 lg:h-[420px]"
            />
          </div>

          {/* Product Information */}
          <div className="flex min-w-0 flex-col justify-center border-t border-gray-100 p-4 sm:p-8 md:border-l md:border-t-0 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 sm:text-sm">
              {product.brand}
            </p>

            <h1 className="mt-2 break-words text-xl font-bold leading-tight text-gray-900 sm:mt-3 sm:text-2xl lg:text-3xl">
              {product.product_name}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Category: {product.category}
            </p>

            {/* Price */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-6">
              <span className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Rs. {discountedPrice.toLocaleString("en-IN")}
              </span>

              {product.discount > 0 && (
                <>
                  <span className="text-base text-gray-400 line-through sm:text-lg">
                    Rs. {product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                    Save {product.discount}%
                  </span>
                </>
              )}
            </div>

            <div className="my-5 border-t border-gray-100 sm:my-7" />

            {/* Description */}
            <h3 className="font-semibold text-gray-900">Product Description</h3>

            <p className="mt-2 break-words text-sm leading-6 text-gray-600 sm:mt-3 sm:leading-7">
              {product.description}
            </p>

            {/* Stock */}
            <div className="mt-5 flex items-center gap-2 sm:mt-6">
              <MdInventory2 className="shrink-0 text-xl text-gray-500" />

              <span
                className={`text-sm font-semibold ${
                  product.stock > 0 ? "text-green-600" : "text-red-500"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} items available`
                  : "Out of Stock"}
              </span>
            </div>

            {/* Quantity */}
            <div className="mt-5 flex items-center justify-between gap-4 sm:mt-7 sm:block">
              <p className="text-sm font-semibold text-gray-800 sm:mb-3">
                Quantity
              </p>

              <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-200">
                <button
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  onClick={() => setQty((prev) => prev - 1)}
                  className="flex h-11 w-11 items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                >
                  <FaMinus size={12} />
                </button>

                <span className="min-w-12 text-center font-semibold">{qty}</span>

                <button
                  aria-label="Increase quantity"
                  disabled={qty >= product.stock}
                  onClick={() => setQty((prev) => prev + 1)}
                  className="flex h-11 w-11 items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                >
                  <FaPlus size={12} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              disabled={product.stock <= 0}
              onClick={() => {
                // Connect your addToCart function here.
                console.log("Product:", product.id, "Quantity:", qty);
              }}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-300 sm:mt-8 sm:py-4"
            >
              <FaShoppingCart />
              Add to Cart
            </button>

            <p className="mt-3 text-center text-xs text-gray-400 sm:mt-4">
              Quality products at the best prices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
