import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2, ArrowLeft } from "lucide-react";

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

const Wishlist = () => {
  const { wishlistItems, toggleWishlist, addToCart } = useShop();

  if (wishlistItems.length === 0) {
    return (
      <>
        <SEO
          title="Wishlist | GlamCart"
          description="View your saved GlamCart products. Add your favorite beauty, makeup, skincare, and lifestyle products to wishlist for later."
          keywords="GlamCart wishlist, saved products, beauty wishlist, makeup wishlist, skincare products"
          url={`${SITE_URL}/wishlist`}
          image={`${SITE_URL}/og-image.jpg`}
          type="website"
        >
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Wishlist | GlamCart",
              url: `${SITE_URL}/wishlist`,
              description:
                "View and manage your saved GlamCart wishlist products.",
            })}
          </script>
        </SEO>

        <main className="min-h-[60vh] bg-white px-4 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-pink-50 text-pink-500">
              <Heart size={38} />
            </div>

            <h1 className="text-4xl font-bold text-slate-900">
              Your Wishlist is Empty
            </h1>

            <p className="mt-3 text-slate-500">
              Save your favorite GlamCart products here.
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
        title="My Wishlist | GlamCart"
        description={`You have ${wishlistItems.length} saved product(s) in your GlamCart wishlist. Review your favorite beauty, makeup, skincare, and lifestyle products.`}
        keywords="GlamCart wishlist, favorite products, beauty products, makeup products, online shopping"
        url={`${SITE_URL}/wishlist`}
        image={`${SITE_URL}/og-image.jpg`}
        type="website"
      >
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "My Wishlist | GlamCart",
            url: `${SITE_URL}/wishlist`,
            description:
              "Review your saved GlamCart wishlist products before adding them to cart.",
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "GlamCart Wishlist Products",
            itemListElement: wishlistItems.map((item, index) => {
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
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900">My Wishlist</h1>
            <p className="mt-2 text-slate-500">
              {wishlistItems.length} saved product(s).
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistItems.map((item) => {
              const productId = getProductId(item);

              return (
                <div
                  key={productId}
                  className="rounded-3xl border border-pink-100 bg-white p-4 shadow-sm"
                >
                  <Link
                    to={`/product/${productId}`}
                    className="block overflow-hidden rounded-2xl bg-pink-50"
                  >
                    <img
                      src={getImageUrl(getProductImage(item))}
                      alt={`${item.name || item.title} at GlamCart`}
                      className="h-64 w-full object-cover"
                    />
                  </Link>

                  <div className="pt-4">
                    <Link
                      to={`/product/${productId}`}
                      className="text-lg font-bold text-slate-900 hover:text-pink-500"
                    >
                      {item.name || item.title}
                    </Link>

                    <p className="mt-1 text-sm text-slate-500">
                      {item.category?.name || item.categoryName || "GlamCart"}
                    </p>

                    <p className="mt-3 text-lg font-bold text-pink-500">
                      {formatPrice(item.price || 0)}
                    </p>

                    <div className="mt-4 flex gap-3">
                      <button
                        type="button"
                        onClick={() => addToCart(item, 1)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-pink-500 px-4 py-3 text-sm font-semibold text-white hover:bg-pink-600"
                      >
                        <ShoppingBag size={16} />
                        Add to Cart
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        className="rounded-xl border border-pink-100 px-4 py-3 text-pink-500 hover:bg-pink-50"
                        aria-label="Remove product from wishlist"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
};

export default Wishlist;