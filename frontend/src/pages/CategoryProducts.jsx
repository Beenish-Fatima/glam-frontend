import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, ShoppingBag, Star } from "lucide-react";

import SEO from "../components/seo/SEO";
import { getProducts } from "../services/productService";
import { getCategories } from "../services/categoryService";
import { getImageUrl } from "../utils/imageUrl";
import { formatPrice } from "../utils/formatPrice";
import { useShop } from "../context/ShopContext";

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
  return String(html).replace(/<[^>]*>/g, "").trim();
};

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

const getProductCategoryId = (product) => {
  if (!product?.category) return product?.categoryId || "";

  if (typeof product.category === "string") {
    return product.category;
  }

  return product.category?._id || product.category?.id || product.categoryId || "";
};

const CategoryProducts = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);

      const [productRes, categoryRes] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);

      setProducts(normalizeArray(productRes, "products"));
      setCategories(normalizeArray(categoryRes, "categories"));
    } catch (error) {
      console.error("CATEGORY PRODUCTS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const selectedCategory = useMemo(() => {
    return categories.find((category) => {
      const categoryId = category?._id || category?.id;
      return categoryId === id;
    });
  }, [categories, id]);

  const categoryProducts = useMemo(() => {
    return products.filter((product) => getProductCategoryId(product) === id);
  }, [products, id]);

  const categoryName = selectedCategory?.name || selectedCategory?.title || "Category Products";

  const categoryDescription =
    stripHtml(selectedCategory?.metaDescription) ||
    stripHtml(selectedCategory?.metaDesc) ||
    stripHtml(selectedCategory?.description) ||
    `Shop ${categoryName} online at GlamCart. Discover premium beauty, makeup, skincare, lifestyle, and accessories products.`;

  const canonicalUrl = `${SITE_URL}/category/${id}`;

  const seoImage =
    categoryProducts.length > 0
      ? getImageUrl(getProductImage(categoryProducts[0]))
      : `${SITE_URL}/og-image.jpg`;

  return (
    <main className="bg-white px-4 py-10 md:px-8">
      <SEO
        title={`${categoryName} | GlamCart`}
        description={categoryDescription.slice(0, 160)}
        keywords={`${categoryName}, GlamCart, online shopping, beauty products, makeup, skincare, lifestyle products, ecommerce Pakistan`}
        url={canonicalUrl}
        image={seoImage}
        type="website"
      >
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${categoryName} | GlamCart`,
            url: canonicalUrl,
            description: categoryDescription.slice(0, 160),
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${categoryName} Products`,
            itemListElement: categoryProducts.slice(0, 12).map((product, index) => {
              const productId = getProductId(product);

              return {
                "@type": "ListItem",
                position: index + 1,
                url: `${SITE_URL}/product/${productId}`,
                item: {
                  "@type": "Product",
                  name: product.name || product.title,
                  image: getImageUrl(getProductImage(product)),
                  offers: {
                    "@type": "Offer",
                    priceCurrency: "PKR",
                    price: product.price || 0,
                    availability:
                      product.countInStock > 0 || product.stock > 0
                        ? "https://schema.org/InStock"
                        : "https://schema.org/OutOfStock",
                  },
                },
              };
            }),
          })}
        </script>
      </SEO>

      <section className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-pink-500 hover:text-pink-600"
        >
          <ArrowLeft size={18} />
          Back to Categories
        </Link>

        <div className="mb-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-slate-900">
            {categoryName}
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-slate-500">
            {categoryDescription || "Explore products available in this category."}
          </p>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-pink-500" />
        </div>

        {loading ? (
          <p className="text-center text-slate-500">Loading products...</p>
        ) : categoryProducts.length === 0 ? (
          <div className="rounded-3xl bg-pink-50 p-10 text-center">
            <h2 className="text-2xl font-bold text-slate-900">
              No products found
            </h2>
            <p className="mt-2 text-slate-500">
              No products are added in this category yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categoryProducts.map((product, index) => {
              const productId = getProductId(product);
              const wished = isInWishlist(productId);

              if (!productId) return null;

              return (
                <Link
                  to={`/product/${productId}`}
                  key={productId}
                  className="group rounded-2xl border border-pink-100 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative overflow-hidden rounded-xl bg-pink-50">
                    <img
                      src={getImageUrl(getProductImage(product))}
                      alt={`${product.name || product.title} at GlamCart`}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    {index === 0 && (
                      <span className="absolute left-3 top-3 rounded-full bg-pink-500 px-3 py-1 text-xs font-semibold text-white">
                        Popular
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(product);
                      }}
                      className="absolute right-3 top-3 rounded-full bg-white p-2 text-pink-500 shadow"
                      aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart
                        size={17}
                        fill={wished ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <div className="pt-4">
                    <p className="line-clamp-1 text-base font-bold text-slate-900">
                      {product.name || product.title}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {product.category?.name ||
                        selectedCategory?.name ||
                        "GlamCart"}
                    </p>

                    <div className="mt-2 flex items-center gap-1 text-yellow-400">
                      {[1, 2, 3, 4, 5].map((item) => (
                        <Star key={item} size={14} fill="currentColor" />
                      ))}
                      <span className="ml-1 text-xs text-slate-400">
                        ({product.numReviews || product.reviewsCount || 0})
                      </span>
                    </div>

                    <p className="mt-2 text-lg font-bold text-slate-900">
                      {formatPrice(product.price || 0)}
                    </p>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          addToCart(product, 1);
                        }}
                        className="flex-1 rounded-lg border border-pink-100 py-3 text-sm font-semibold hover:bg-pink-500 hover:text-white"
                      >
                        Add to Cart
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          addToCart(product, 1);
                        }}
                        className="rounded-lg border border-pink-100 p-3 text-pink-500"
                        aria-label="Add to shopping bag"
                      >
                        <ShoppingBag size={17} />
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};

export default CategoryProducts;