import { useContext } from "react";
import { useNavigate } from "react-router";
import { cartContext } from "../context/CartContext";
import api from "../config/api"
import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaShoppingBag,
  FaArrowLeft,
  FaLock,
} from "react-icons/fa";

const Cart = () => {
  const navigate = useNavigate();

  const { carts, removeCart, loading, updateCart } = useContext(cartContext)!;

  const totalItems = carts.reduce((sum, cart) => sum + cart.qty, 0);
  const totalAmount = carts.reduce(
    (total, cart) => total + cart.qty * cart.product.price,
    0
  );

  const createOrder = async () => {
      try{
        const response =await api.post ("/api/order/createorder",{
          cart:carts,
        })
        if(response.data.success){
          
        }

      }
      catch(err){

      }
    // navigate("/payment", { state: { data, totalAmount } });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-orange-50/40">
        <div
          role="status"
          aria-label="Loading your cart"
          className="h-8 w-8 animate-spin rounded-full border-2 border-orange-200 border-t-orange-600"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50/40 px-4 py-6">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <h1 className="text-xl font-bold text-gray-900">
            Your cart
            <span className="ml-2 text-sm font-normal text-gray-500">
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
          </h1>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:text-orange-700"
          >
            <FaArrowLeft size={11} />
            Continue shopping
          </button>
        </div>

        {carts.length === 0 ? (
          <div className="mx-auto max-w-sm rounded-2xl bg-white px-6 py-10 text-center shadow-sm ring-1 ring-orange-100">
            <FaShoppingBag className="mx-auto text-3xl text-orange-500" />
            <h2 className="mt-3 font-semibold text-gray-900">
              Your cart is empty
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Add something you like and it will show up here.
            </p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Start shopping
            </button>
          </div>
        ) : (
          <div className="grid items-start gap-4 md:grid-cols-[1fr_260px]">
            {/* Items */}
            <ul className="divide-y divide-gray-100 rounded-2xl bg-white px-3 shadow-sm ring-1 ring-orange-100">
              {carts.map((cart) => (
                <li key={cart.id} className="flex gap-3 py-3">
                  <img
                    src={cart.product.img}
                    alt={cart.product.product_name}
                    className="h-16 w-16 shrink-0 rounded-xl bg-orange-50 object-contain p-1"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-gray-900">
                          {cart.product.product_name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          Rs. {cart.product.price.toLocaleString()} each
                        </p>
                      </div>

                      <button
                        onClick={() => removeCart(cart.id.toString())}
                        aria-label={`Remove ${cart.product.product_name}`}
                        className="p-1 text-gray-400 transition hover:text-red-600"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full bg-gray-100">
                        <button
                          disabled={cart.qty <= 1}
                          onClick={() =>
                            updateCart(cart.id.toString(), "decrement")
                          }
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-gray-600 hover:bg-orange-100 hover:text-orange-700 disabled:pointer-events-none disabled:opacity-30"
                        >
                          <FaMinus size={9} />
                        </button>

                        <span className="min-w-6 text-center text-sm font-semibold tabular-nums">
                          {cart.qty}
                        </span>

                        <button
                          onClick={() =>
                            updateCart(cart.id.toString(),"increment")
                          }
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-gray-600 hover:bg-orange-100 hover:text-orange-700"
                        >
                          <FaPlus size={9} />
                        </button>
                      </div>

                      <p className="text-sm font-bold tabular-nums text-gray-900">
                        Rs. {(cart.qty * cart.product.price).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Summary */}
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-orange-100 md:sticky md:top-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  Rs. {totalAmount.toLocaleString()}
                </span>
              </div>
              <div className="mt-2 flex justify-between text-sm text-gray-600">
                <span>Delivery</span>
                <span className="text-green-600">At checkout</span>
              </div>

              <div className="my-3 border-t border-dashed border-gray-300" />

              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="text-xl font-bold tabular-nums text-orange-600">
                  Rs. {totalAmount.toLocaleString()}
                </span>
              </div>

              <button
                onClick={createOrder}
                className="mt-4 w-full rounded-full bg-orange-600 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                Proceed to checkout
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-gray-500">
                <FaLock size={10} className="text-green-600" />
                Secure checkout

              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
