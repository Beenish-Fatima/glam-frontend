import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  MapPin,
  User,
  Phone,
  Mail,
  ShoppingBag,
  CheckCircle,
} from "lucide-react";

import SEO from "../components/seo/SEO";
import { useShop } from "../context/ShopContext";
import { getImageUrl } from "../utils/imageUrl";
import { formatPrice } from "../utils/formatPrice";
import { createOrder } from "../services/orderService";

const SITE_URL = "http://localhost:5173";

const getProductImage = (product) => {
  return (
    product?.image ||
    product?.images?.[0] ||
    product?.thumbnail ||
    product?.photo ||
    product?.productImage
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useShop();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "Cash on Delivery",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const shippingFee = cartTotal >= 5000 ? 0 : 250;
  const grandTotal = cartTotal + shippingFee;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (
      !form.fullName ||
      !form.email ||
      !form.phone ||
      !form.address ||
      !form.city
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      setPlacingOrder(true);

      const orderPayload = {
        orderItems: cartItems.map((item) => ({
          product: item._id || item.id,
          name: item.name || item.title,
          image:
            item.image ||
            item.images?.[0] ||
            item.thumbnail ||
            item.photo ||
            item.productImage,
          price: Number(item.price || 0),
          quantity: Number(item.quantity || 1),
        })),

        shippingAddress: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
        },

        paymentMethod: form.paymentMethod,
        shippingFee,
        totalPrice: grandTotal,
        totalAmount: grandTotal,
      };

      const res = await createOrder(orderPayload);

      console.log("ORDER CREATED:", res);

      setOrderPlaced(true);
      clearCart();

      setTimeout(() => {
        navigate("/");
      }, 2500);
    } catch (error) {
      console.error("CREATE ORDER ERROR:", error);
      alert(error.message || "Failed to place order.");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <>
        <SEO
          title="Checkout | GlamCart"
          description="Your cart is empty. Add your favorite beauty, makeup, skincare, and lifestyle products before proceeding to GlamCart checkout."
          keywords="GlamCart checkout, empty cart, online shopping, beauty products checkout"
          url={`${SITE_URL}/checkout`}
          image={`${SITE_URL}/og-image.jpg`}
          type="website"
        >
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CheckoutPage",
              name: "Checkout | GlamCart",
              url: `${SITE_URL}/checkout`,
              description:
                "Complete your GlamCart checkout after adding products to cart.",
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
              Please add products before proceeding to checkout.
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

  if (orderPlaced) {
    return (
      <>
        <SEO
          title="Order Placed Successfully | GlamCart"
          description="Your GlamCart order has been placed successfully. Thank you for shopping with GlamCart."
          keywords="GlamCart order placed, order success, online shopping order"
          url={`${SITE_URL}/checkout`}
          image={`${SITE_URL}/og-image.jpg`}
          type="website"
        >
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Order Placed Successfully | GlamCart",
              url: `${SITE_URL}/checkout`,
              description:
                "Your GlamCart order has been placed successfully.",
            })}
          </script>
        </SEO>

        <main className="min-h-[60vh] bg-white px-4 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle size={48} />
            </div>

            <h1 className="text-4xl font-bold text-slate-900">
              Order Placed Successfully
            </h1>

            <p className="mt-3 text-slate-500">
              Thank you for shopping with GlamCart. Redirecting you to home
              page...
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Checkout | GlamCart"
        description="Complete your GlamCart checkout by adding shipping details and selecting your payment method for beauty, makeup, skincare, and lifestyle products."
        keywords="GlamCart checkout, online checkout, beauty products checkout, makeup shopping, cash on delivery"
        url={`${SITE_URL}/checkout`}
        image={`${SITE_URL}/og-image.jpg`}
        type="website"
      >
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CheckoutPage",
            name: "Checkout | GlamCart",
            url: `${SITE_URL}/checkout`,
            description:
              "Complete your shipping and payment details for your GlamCart order.",
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Order",
            merchant: {
              "@type": "Organization",
              name: "GlamCart",
              url: SITE_URL,
            },
            priceCurrency: "PKR",
            price: grandTotal,
            acceptedOffer: cartItems.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: item.name || item.title,
                image: getImageUrl(getProductImage(item)),
              },
              price: item.price || 0,
              priceCurrency: "PKR",
              eligibleQuantity: {
                "@type": "QuantitativeValue",
                value: Number(item.quantity || 1),
              },
            })),
          })}
        </script>
      </SEO>

      <main className="bg-white px-4 py-10 md:px-8">
        <section className="mx-auto max-w-7xl">
          <Link
            to="/cart"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-pink-500 hover:text-pink-600"
          >
            <ArrowLeft size={18} />
            Back to Cart
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900">Checkout</h1>
            <p className="mt-2 text-slate-500">
              Complete your shipping and payment details.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            {/* Checkout Form */}
            <form
              onSubmit={handlePlaceOrder}
              className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm"
            >
              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Shipping Details
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Full Name
                  </label>
                  <div className="flex items-center rounded-xl border border-pink-100 px-4">
                    <User size={18} className="text-pink-500" />
                    <input
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      className="w-full px-3 py-4 outline-none"
                      autoComplete="name"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email
                  </label>
                  <div className="flex items-center rounded-xl border border-pink-100 px-4">
                    <Mail size={18} className="text-pink-500" />
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter email"
                      className="w-full px-3 py-4 outline-none"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone
                  </label>
                  <div className="flex items-center rounded-xl border border-pink-100 px-4">
                    <Phone size={18} className="text-pink-500" />
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className="w-full px-3 py-4 outline-none"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    City
                  </label>
                  <div className="flex items-center rounded-xl border border-pink-100 px-4">
                    <MapPin size={18} className="text-pink-500" />
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Enter city"
                      className="w-full px-3 py-4 outline-none"
                      autoComplete="address-level2"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Complete Address
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House no, street, area..."
                    rows="4"
                    className="w-full rounded-xl border border-pink-100 px-4 py-4 outline-none"
                    autoComplete="street-address"
                  />
                </div>
              </div>

              <h2 className="mb-6 mt-10 text-2xl font-bold text-slate-900">
                Payment Method
              </h2>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-pink-100 p-5">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={form.paymentMethod === "Cash on Delivery"}
                    onChange={handleChange}
                    className="accent-pink-500"
                  />
                  <div>
                    <p className="font-bold text-slate-900">
                      Cash on Delivery
                    </p>
                    <p className="text-sm text-slate-500">
                      Pay when your order arrives.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-pink-100 p-5">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Card Payment"
                    checked={form.paymentMethod === "Card Payment"}
                    onChange={handleChange}
                    className="accent-pink-500"
                  />
                  <div>
                    <p className="font-bold text-slate-900">Card Payment</p>
                    <p className="text-sm text-slate-500">
                      Demo option for now.
                    </p>
                  </div>
                </label>
              </div>

              <button
                type="submit"
                disabled={placingOrder}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-8 py-4 font-semibold text-white hover:bg-pink-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <CreditCard size={20} />
                {placingOrder ? "Placing Order..." : "Place Order"}
              </button>
            </form>

            {/* Order Summary */}
            <aside className="h-fit rounded-3xl bg-pink-50 p-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item._id || item.id}
                    className="flex gap-4 rounded-2xl bg-white p-3"
                  >
                    <img
                      src={getImageUrl(getProductImage(item))}
                      alt={`${item.name || item.title} at GlamCart`}
                      className="h-20 w-20 rounded-xl object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="line-clamp-1 font-bold text-slate-900">
                        {item.name || item.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Qty: {item.quantity || 1}
                      </p>

                      <p className="mt-1 font-bold text-pink-500">
                        {formatPrice(
                          Number(item.price || 0) * Number(item.quantity || 1)
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 border-t border-pink-200 pt-5 text-slate-600">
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

                <div className="flex justify-between border-t border-pink-200 pt-4 text-xl font-bold text-slate-900">
                  <span>Total</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
};

export default Checkout;