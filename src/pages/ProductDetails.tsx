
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
    (item:IProduct) => item.id === Number(id)
  );

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-gray-500 animate-pulse">Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-500">
        Unable to load product. Please try again.
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-5 text-blue-600 hover:underline"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const discountedPrice =
    product.price - (product.price * product.discount) / 100;

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-6xl">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-7 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          <FaArrowLeft />
          Back
        </button>

        <div className="grid overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-2">

          {/* Product Image */}
          <div className="relative flex min-h-80 items-center justify-center bg-white p-8 sm:min-h-[500px]">

            {product.discount > 0 && (
              <span className="absolute left-6 top-6 rounded-full bg-red-500 px-4 py-2 text-xs font-bold text-white">
                {product.discount}% OFF
              </span>
            )}

            <img
              src={product.img}
              alt={product.product_name}
              className="max-h-[420px] w-full object-contain transition duration-500 hover:scale-105"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center border-t p-6 sm:p-10 md:border-l md:border-t-0">

            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              {product.brand}
            </p>

            <h1 className="mt-3 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
              {product.product_name}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Category: {product.category}
            </p>

            {/* Price */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-gray-900">
                Rs. {discountedPrice.toLocaleString("en-IN")}
              </span>

              {product.discount > 0 && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    Rs. {product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                    Save {product.discount}%
                  </span>
                </>
              )}
            </div>

            <div className="my-7 border-t border-gray-100" />

            {/* Description */}
            <h3 className="font-semibold text-gray-900">
              Product Description
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              {product.description}
            </p>

            {/* Stock */}
            <div className="mt-6 flex items-center gap-2">
              <MdInventory2 className="text-xl text-gray-500" />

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
            <div className="mt-7">
              <p className="mb-3 text-sm font-semibold text-gray-800">
                Quantity
              </p>

              <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-200">
                <button
                  disabled={qty <= 1}
                  onClick={() => setQty((prev) => prev - 1)}
                  className="p-3 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                >
                  <FaMinus size={12} />
                </button>

                <span className="min-w-12 text-center font-semibold">
                  {qty}
                </span>

                <button
                  disabled={qty >= product.stock}
                  onClick={() => setQty((prev) => prev + 1)}
                  className="p-3 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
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
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              <FaShoppingCart />
              Add to Cart
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Quality products at the best prices.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
