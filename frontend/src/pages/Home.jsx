import { useEffect, useMemo, useState } from "react";
import {
  Heart,
  ShoppingBag,
  Star,
  ArrowRight,
  Award,
  Truck,
  Lock,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";

import SEO from "../components/seo/SEO";
import { getCategories } from "../services/categoryService";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/formatPrice";
import { getImageUrl } from "../utils/imageUrl";

const SITE_URL = "http://localhost:5173";

const normalizeArray = (res, key) => {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.[key])) return res[key];
  if (Array.isArray(res?.data)) return res.data;
  if (Array.isArray(res?.data?.[key])) return res.data[key];
  if (Array.isArray(res?.items)) return res.items;
  if (Array.isArray(res?.result)) return res.result;
  return [];
};

const stripHtml = (html = "") => {
  if (!html) return "";
  return String(html).replace(/<[^>]*>/g, "").slice(0, 120);
};

const getProductImage = (product) => {
  return (
    product?.image ||
    product?.images?.[0] ||
    product?.thumbnail ||
    product?.photo ||
    product?.productImage
  );
};

/*
  Manual frontend category images.
  Images should be placed inside:
  frontend/public/categories/

  Example:
  frontend/public/categories/category-blush.jpg

  Public folder images are accessed like:
  /categories/category-blush.jpg
*/
const categoryImageMap = {
  blush: "/categories/category-blush.jpg",
  mascara: "/categories/category-mascara.jpg",
  skincare: "/categories/category-skincare.jpg",
  "skin care": "/categories/category-skincare.jpg",
  lipstick: "/categories/category-lipstick.jpg",
  foundation: "/categories/category-foundation.jpg",
};

const getCategoryImage = (category) => {
  const categoryName = String(category?.name || category?.title || "")
    .toLowerCase()
    .trim();

  return (
    categoryImageMap[categoryName] ||
    category?.image ||
    category?.thumbnail ||
    category?.photo ||
    category?.categoryImage ||
    ""
  );
};

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHomeData = async () => {
    try {
      setLoading(true);
      setError("");

      const [categoryRes, productRes] = await Promise.all([
        getCategories(),
        getProducts(),
      ]);

      console.log("CATEGORY RESPONSE:", categoryRes);
      console.log("PRODUCT RESPONSE:", productRes);

      setCategories(normalizeArray(categoryRes, "categories"));
      setProducts(normalizeArray(productRes, "products"));
    } catch (error) {
      console.error("HOME DATA ERROR:", error);
      setError(error.message || "Unable to load frontend data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  const featuredProducts = useMemo(() => {
    const featured = products.filter(
      (product) =>
        product?.featured === true ||
        product?.isFeatured === true ||
        product?.isBestSeller === true
    );

    return featured.length > 0 ? featured.slice(0, 6) : products.slice(0, 6);
  }, [products]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SEO
        title="GlamCart | Online Beauty, Makeup & Lifestyle Store"
        description="Shop premium beauty, makeup, skincare, lifestyle, and accessories online at GlamCart. Discover best sellers, curated categories, and trendy products."
        keywords="GlamCart, beauty products, makeup store, online cosmetics, skincare, lifestyle products, ecommerce Pakistan, online shopping"
        url={SITE_URL}
        image={`${SITE_URL}/og-image.jpg`}
        type="website"
      >
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "GlamCart",
            url: SITE_URL,
            description:
              "GlamCart is an online beauty, makeup, lifestyle, and accessories store.",
            potentialAction: {
              "@type": "SearchAction",
              target: `${SITE_URL}/?search={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "GlamCart",
            url: SITE_URL,
            logo: `${SITE_URL}/og-image.jpg`,
            sameAs: [],
          })}
        </script>
      </SEO>

      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-r from-pink-50 via-rose-50 to-orange-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8 lg:py-20">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-pink-500">
              Beauty that empowers
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Glow Into Your{" "}
              <span className="block text-pink-500">Best Look</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Discover premium beauty and makeup essentials curated to bring out
              your natural radiance.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-pink-500 px-8 py-4 font-semibold text-white shadow-lg shadow-pink-200 hover:bg-pink-600"
              >
                Shop Now
                <ArrowRight size={18} />
              </a>

              <a
                href="#categories"
                className="inline-flex items-center justify-center rounded-xl border border-pink-300 px-8 py-4 font-semibold text-pink-600 hover:bg-pink-50"
              >
                Explore Collections
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] bg-white p-3 shadow-2xl shadow-pink-100">
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80"
                alt="GlamCart premium beauty and makeup products"
                className="h-[430px] w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div className="mx-auto mt-6 max-w-7xl px-4 md:px-8">
          <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        </div>
      )}

      {/* Categories from Admin */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-3xl font-bold">Shop by Category</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-pink-500" />
        </div>

        {loading ? (
          <p className="text-center text-slate-500">Loading categories...</p>
        ) : categories.length === 0 ? (
          <p className="text-center text-slate-500">
            No categories found. Add categories from admin.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {categories.slice(0, 5).map((category) => {
              const categoryImage = getCategoryImage(category);

              return (
                <Link
                  to={`/category/${category._id || category.id}`}
                  key={category._id || category.id}
                  className="group overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-40 items-center justify-center overflow-hidden bg-pink-50">
                    {categoryImage ? (
                      <img
                        src={categoryImage}
                        alt={category.name || category.title || "Category"}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <Package size={38} className="text-pink-300" />
                    )}
                  </div>

                  <div className="relative px-5 pb-6 pt-10 text-center">
                    <div className="absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border border-pink-200 bg-white text-pink-500 shadow-md">
                      <Package size={26} />
                    </div>

                    <h3 className="font-bold">
                      {category.name || category.title || "Category"}
                    </h3>

                    {(category.description || category.shortDescription) && (
                      <p className="mt-2 text-xs text-slate-500">
                        {stripHtml(
                          category.description || category.shortDescription
                        )}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Products from Admin */}
      <section id="products" className="mx-auto max-w-7xl px-4 pb-10 md:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-3xl font-bold">Best Sellers</h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-pink-500" />
          </div>

          <a href="#products" className="text-sm font-semibold text-pink-500">
            View All Products <ArrowRight className="inline" size={15} />
          </a>
        </div>

        {loading ? (
          <p className="text-center text-slate-500">Loading products...</p>
        ) : featuredProducts.length === 0 ? (
          <p className="text-center text-slate-500">
            No products found. Add products from admin.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {featuredProducts.map((product, index) => (
              <Link
                to={`/product/${product._id}`}
                key={product._id}
                className="group rounded-2xl border border-pink-100 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative overflow-hidden rounded-xl bg-pink-50">
                  <img
                    src={getImageUrl(getProductImage(product))}
                    alt={`${product.name || product.title || "Product"} at GlamCart`}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  {index === 0 && (
                    <span className="absolute left-3 top-3 rounded-full bg-pink-500 px-3 py-1 text-xs font-semibold text-white">
                      Bestseller
                    </span>
                  )}

                  {(product.featured || product.isFeatured) && index !== 0 && (
                    <span className="absolute left-3 top-3 rounded-full bg-purple-500 px-3 py-1 text-xs font-semibold text-white">
                      New
                    </span>
                  )}

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className="absolute right-3 top-3 rounded-full bg-white p-2 text-pink-500 shadow"
                    aria-label="Add product to wishlist"
                  >
                    <Heart size={16} />
                  </button>
                </div>

                <div className="pt-4">
                  <p className="line-clamp-1 text-sm font-semibold">
                    {product.name || product.title || "Product Name"}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {product.category?.name ||
                      product.categoryName ||
                      "GlamCart"}
                  </p>

                  <div className="mt-2 flex items-center gap-1 text-yellow-400">
                    {[1, 2, 3, 4, 5].map((item) => (
                      <Star key={item} size={13} fill="currentColor" />
                    ))}
                    <span className="ml-1 text-xs text-slate-400">
                      ({product.numReviews || product.reviewsCount || 0})
                    </span>
                  </div>

                  <p className="mt-2 font-bold text-slate-900">
                    {formatPrice(product.price || 0)}
                  </p>

                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      className="flex-1 rounded-lg border border-pink-100 py-2 text-xs font-semibold hover:bg-pink-500 hover:text-white"
                    >
                      Add to Cart
                    </button>

                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      className="rounded-lg border border-pink-100 p-2 text-pink-500"
                      aria-label="Add product to shopping bag"
                    >
                      <ShoppingBag size={15} />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Sale Banner */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-pink-100 via-rose-100 to-orange-100 px-8 py-10 shadow-sm md:flex md:items-center md:justify-between">
          <div>
            <p className="font-serif text-xl text-pink-500">Summer Glow Sale</p>
            <h2 className="mt-2 text-4xl font-bold text-pink-600">
              Up to 30% Off
            </h2>
            <p className="mt-2 text-slate-600">
              On selected beauty must-haves from GlamCart.
            </p>
            <button className="mt-5 rounded-lg bg-pink-500 px-6 py-3 text-sm font-semibold text-white">
              Shop the Sale
            </button>
          </div>

          <div className="mt-8 hidden rounded-full bg-pink-500 px-10 py-10 text-center font-bold text-white md:block">
            Limited
            <br />
            Time Only!
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-12 md:grid-cols-4 md:px-8">
        {[
          {
            icon: Award,
            title: "Authentic Products",
            text: "100% genuine beauty products from trusted brands.",
          },
          {
            icon: Truck,
            title: "Fast Delivery",
            text: "Quick and reliable shipping at your doorstep.",
          },
          {
            icon: Lock,
            title: "Secure Checkout",
            text: "Your payment and personal info are protected.",
          },
          {
            icon: Heart,
            title: "Beauty Picks",
            text: "Curated selections just for you.",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border border-pink-100 bg-white p-5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-pink-100 text-pink-500">
                <Icon size={25} />
              </div>
              <div>
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{item.text}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-pink-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 md:px-8">
          <div>
            <a href="/" className="text-3xl font-bold italic">
              <span className="text-pink-500">Glam</span>
              <span>Cart</span>
            </a>
            <p className="mt-4 text-sm leading-6 text-slate-500">
              Your one-stop destination for premium beauty and makeup products.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Quick Links</h4>
            <div className="space-y-2 text-sm text-slate-500">
              <p>Home</p>
              <p>Shop</p>
              <p>Categories</p>
              <p>Best Sellers</p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Contact Us</h4>
            <div className="space-y-2 text-sm text-slate-500">
              <p>+92 300 1234567</p>
              <p>hello@glamcart.com</p>
              <p>123 Beauty Lane, Lahore, Pakistan</p>
            </div>
          </div>
        </div>

        <div className="border-t border-pink-100 py-4 text-center text-xs text-slate-500">
          © 2026 GlamCart. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;