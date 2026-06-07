import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";

import SEO from "../components/seo/SEO";
import { useShop } from "../context/ShopContext";
import { getImageUrl } from "../utils/imageUrl";
import { formatPrice } from "../utils/formatPrice";

const SITE_URL = "http://localhost:5173";

const getProductId = (product) => product?._id || product?.id;

const getProductImage = (product) => {
  return (
    product?.image ||
    product?.images?.[0] ||
    product?.thumbnail ||
    product?.photo ||
    product?.productImage
  );
};

const Cart = () => {
  const {
    cartItems,
    cartTotal,
    removeFromCart,
    updateCartQuantity,
    clearCart,
  } = useShop();

  const shippingFee = cartTotal >= 5000 ? 0 : 250;
  const grandTotal = cartTotal + shippingFee;

  if (cartItems.length === 0) {
    return (
      <>
        <SEO
          title="Shopping Cart | GlamCart"
          description="View and manage your GlamCart shopping cart. Add your favorite beauty, makeup, skincare, and lifestyle products before checkout."
          keywords="GlamCart cart, shopping cart, online shopping cart, beauty products cart, makeup cart"
          url={`${SITE_URL}/cart`}
          image={`${SITE_URL}/og-image.jpg`}
          type="website"
        >
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Shopping Cart | GlamCart",
              url: `${SITE_URL}/cart`,
              description:
                "View and manage your GlamCart shopping cart before checkout.",
            })}
          </script>
        </SEO>

        <main className="min-h-[60vh] bg-white px-4 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-pink-50 text-pink-500">
              <ShoppingBag size={38} />
            </div>

            <h1 className="text-4xl font-bold text-slate-900">
              Your Cart is Empty
            </h1>

            <p className="mt-3 text-slate-500">
              Looks like you have not added anything to your cart yet.
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-pink-500 px-7 py-4 font-semibold text-white hover:bg-pink-600"
            >
              <ArrowLeft size={18} />
              Continue Shopping
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Shopping Cart | GlamCart"
        description={`Review ${cartItems.length} item(s) in your GlamCart shopping cart. Check your subtotal, shipping fee, and proceed to secure checkout.`}
        keywords="GlamCart cart, shopping cart, checkout, online beauty shopping, makeup products"
        url={`${SITE_URL}/cart`}
        image={`${SITE_URL}/og-image.jpg`}
        type="website"
      >
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Shopping Cart | GlamCart",
            url: `${SITE_URL}/cart`,
            description:
              "Review your selected GlamCart products before checkout.",
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "GlamCart Shopping Cart Items",
            itemListElement: cartItems.map((item, index) => {
              const productId = getProductId(item);

              return {
                "@type": "ListItem",
                position: index + 1,
                url: `${SITE_URL}/product/${productId}`,
                item: {
                  "@type": "Product",
                  name: item.name || item.title,
                  image: getImageUrl(getProductImage(item)),
                  offers: {
                    "@type": "Offer",
                    priceCurrency: "PKR",
                    price: item.price || 0,
                  },
                },
              };
            }),
          })}
        </script>
      </SEO>

      <main className="bg-white px-4 py-10 md:px-8">
        <section className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900">
                Shopping Cart
              </h1>
              <p className="mt-2 text-slate-500">
                You have {cartItems.length} item(s) in your cart.
              </p>
            </div>

            <button
              type="button"
              onClick={clearCart}
              className="rounded-lg border border-pink-200 px-5 py-3 text-sm font-semibold text-pink-500 hover:bg-pink-50"
            >
              Clear Cart
            </button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div className="space-y-5">
              {cartItems.map((item) => {
                const productId = getProductId(item);
                const quantity = Number(item.quantity || 1);

                return (
                  <div
                    key={productId}
                    className="grid gap-5 rounded-3xl border border-pink-100 bg-white p-5 shadow-sm md:grid-cols-[130px_1fr_auto]"
                  >
                    <Link
                      to={`/product/${productId}`}
                      className="overflow-hidden rounded-2xl bg-pink-50"
                    >
                      <img
                        src={getImageUrl(getProductImage(item))}
                        alt={`${item.name || item.title} at GlamCart`}
                        className="h-32 w-full object-cover"
                      />
                    </Link>

                    <div>
                      <Link
                        to={`/product/${productId}`}
                        className="text-xl font-bold text-slate-900 hover:text-pink-500"
                      >
                        {item.name || item.title}
                      </Link>

                      <p className="mt-1 text-sm text-slate-500">
                        {item.category?.name || item.categoryName || "GlamCart"}
                      </p>

                      <p className="mt-4 text-lg font-bold text-pink-500">
                        {formatPrice(item.price || 0)}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 md:flex-col md:items-end md:justify-between">
                      <button
                        type="button"
                        onClick={() => removeFromCart(productId)}
                        className="rounded-full bg-pink-50 p-3 text-pink-500 hover:bg-pink-100"
                        aria-label="Remove product from cart"
                      >
                        <Trash2 size={18} />
                      </button>

                      <div className="flex items-center overflow-hidden rounded-xl border border-pink-100">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(productId, quantity - 1)
                          }
                          className="px-4 py-3 text-pink-500 hover:bg-pink-50"
                          aria-label="Decrease product quantity"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="min-w-12 px-4 text-center font-bold">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(productId, quantity + 1)
                          }
                          className="px-4 py-3 text-pink-500 hover:bg-pink-50"
                          aria-label="Increase product quantity"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <p className="font-bold text-slate-900">
                        {formatPrice(Number(item.price || 0) * quantity)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="h-fit rounded-3xl bg-pink-50 p-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4 text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    {formatPrice(cartTotal)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-slate-900">
                    {shippingFee === 0 ? "Free" : formatPrice(shippingFee)}
                  </span>
                </div>

                <div className="border-t border-pink-200 pt-4">
                  <div className="flex justify-between text-xl font-bold text-slate-900">
                    <span>Total</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-7 block w-full rounded-xl bg-pink-500 px-6 py-4 text-center font-semibold text-white hover:bg-pink-600"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/"
                className="mt-4 block text-center text-sm font-semibold text-pink-500 hover:text-pink-600"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
};

export default Cart;