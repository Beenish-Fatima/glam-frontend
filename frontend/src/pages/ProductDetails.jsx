import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle,
} from "lucide-react";

import SEO from "../components/seo/SEO";
import { getProductById } from "../services/productService";
import { getImageUrl } from "../utils/imageUrl";
import { formatPrice } from "../utils/formatPrice";
import { useShop } from "../context/ShopContext";

const SITE_URL = "http://localhost:5173";

const stripHtml = (html = "") => {
  return String(html).replace(/<[^>]*>/g, "").trim();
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

const ProductDetails = () => {
  const { id } = useParams();

  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartMessage, setCartMessage] = useState("");
  const [wishlistMessage, setWishlistMessage] = useState("");

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getProductById(id);
      const productData = res?.product || res?.data || res;

      setProduct(productData);
      setSelectedImage(getProductImage(productData));
    } catch (err) {
      console.error("PRODUCT DETAILS ERROR:", err);
      setError(err.message || "Product not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  const productImages = useMemo(() => {
    if (!product) return [];

    const images = [];

    if (product.image) images.push(product.image);

    if (Array.isArray(product.images)) {
      images.push(...product.images);
    }

    if (product.thumbnail) images.push(product.thumbnail);

    return [...new Set(images.filter(Boolean))];
  }, [product]);

  const productId = product?._id || product?.id;
  const wished = productId ? isInWishlist(productId) : false;

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(product, 1);
    setCartMessage("Product added to cart successfully");

    setTimeout(() => {
      setCartMessage("");
    }, 1800);
  };

  const handleWishlist = () => {
    if (!product) return;

    toggleWishlist(product);

    setWishlistMessage(
      wished
        ? "Product removed from wishlist"
        : "Product added to wishlist successfully"
    );

    setTimeout(() => {
      setWishlistMessage("");
    }, 1800);
  };

  const seoTitle = product
    ? product.metaTitle ||
      `${product.name || product.title} | GlamCart Beauty & Makeup`
    : "Product Details | GlamCart";

  const seoDescription = product
    ? stripHtml(
        product.metaDescription ||
          product.metaDesc ||
          product.description ||
          `Buy ${
            product.name || product.title
          } online from GlamCart. Premium beauty and makeup product with fast delivery.`
      ).slice(0, 160)
    : "Explore premium beauty and makeup products at GlamCart.";

  const seoKeywords = product
    ? product.metaKeywords ||
      `${product.name || product.title}, GlamCart, makeup, beauty products, skincare, cosmetics, ${
        product.category?.name || product.categoryName || ""
      }`
    : "GlamCart, beauty products, makeup, skincare";

  const canonicalUrl = `${SITE_URL}/product/${id}`;
  const imageUrl = getImageUrl(getProductImage(product));
  const productName = product?.name || product?.title || "GlamCart Product";
  const productCategory =
    product?.category?.name || product?.categoryName || "Beauty";
  const productBrand = product?.brand || "GlamCart";
  const productPrice = Number(product?.price || 0);
  const productStock = Number(product?.countInStock || product?.stock || 0);
  const productAvailability =
    productStock > 0 ? "in stock" : "out of stock";

  if (loading) {
    return (
      <>
        <SEO
          title="Loading Product | GlamCart"
          description="Loading product details from GlamCart."
          keywords="GlamCart, product details, online shopping"
          url={`${SITE_URL}/product/${id}`}
          image={`${SITE_URL}/og-image.jpg`}
          type="product"
        >
          <meta name="robots" content="noindex, follow" />
        </SEO>

        <div className="min-h-[60vh] flex items-center justify-center bg-white">
          <div className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-pink-100 border-t-pink-500" />
            <p className="text-slate-500">Loading product details...</p>
          </div>
        </div>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <SEO
          title="Product Not Found | GlamCart"
          description="The product you are looking for could not be found on GlamCart."
          keywords="GlamCart, product not found, online shopping"
          url={`${SITE_URL}/product/${id}`}
          image={`${SITE_URL}/og-image.jpg`}
          type="website"
        >
          <meta name="robots" content="noindex, follow" />
        </SEO>

        <div className="min-h-[60vh] flex items-center justify-center bg-white px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900">
              Product Not Found
            </h1>

            <p className="mt-3 text-slate-500">{error}</p>

            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-pink-500 px-6 py-3 font-semibold text-white"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        url={canonicalUrl}
        image={imageUrl}
        type="product"
      >
        {/* Extra Product Meta Tags */}
        <meta property="product:price:amount" content={String(productPrice)} />
        <meta property="product:price:currency" content="PKR" />
        <meta property="product:availability" content={productAvailability} />
        <meta property="product:brand" content={productBrand} />
        <meta property="product:category" content={productCategory} />

        {/* Better Social Image Tags */}
        <meta property="og:image:alt" content={`${productName} at GlamCart`} />
        <meta name="twitter:image:alt" content={`${productName} at GlamCart`} />

        {/* Product Schema for Google */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: productName,
            image: [imageUrl],
            description: seoDescription,
            sku: product.sku || product._id,
            brand: {
              "@type": "Brand",
              name: productBrand,
            },
            category: productCategory,
            offers: {
              "@type": "Offer",
              url: canonicalUrl,
              priceCurrency: "PKR",
              price: productPrice,
              availability:
                productStock > 0
                  ? "https://schema.org/InStock"
                  : "https://schema.org/OutOfStock",
              itemCondition: "https://schema.org/NewCondition",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: product.rating || 5,
              reviewCount: product.numReviews || product.reviewsCount || 1,
            },
          })}
        </script>
      </SEO>

      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-pink-500 hover:text-pink-600"
          >
            <ArrowLeft size={18} />
            Back to Products
          </Link>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Product Images */}
            <div>
              <div className="overflow-hidden rounded-3xl border border-pink-100 bg-pink-50">
                <img
                  src={getImageUrl(selectedImage || getProductImage(product))}
                  alt={`${productName} at GlamCart`}
                  className="h-[520px] w-full object-cover"
                />
              </div>

              {productImages.length > 1 && (
                <div className="mt-5 grid grid-cols-5 gap-3">
                  {productImages.map((img, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`overflow-hidden rounded-xl border ${
                        selectedImage === img
                          ? "border-pink-500"
                          : "border-pink-100"
                      }`}
                      aria-label={`View ${productName} image ${index + 1}`}
                    >
                      <img
                        src={getImageUrl(img)}
                        alt={`${productName} thumbnail ${index + 1}`}
                        className="h-24 w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-pink-500">
                {productCategory}
              </p>

              <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
                {productName}
              </h1>

              <div className="mt-4 flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <Star key={item} size={18} fill="currentColor" />
                  ))}
                </div>

                <span className="text-sm text-slate-500">
                  ({product.numReviews || product.reviewsCount || 0} reviews)
                </span>
              </div>

              <div className="mt-6 flex items-end gap-4">
                <p className="text-4xl font-bold text-pink-500">
                  {formatPrice(productPrice)}
                </p>

                {product.oldPrice && (
                  <p className="text-xl text-slate-400 line-through">
                    {formatPrice(product.oldPrice)}
                  </p>
                )}
              </div>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                {stripHtml(product.description) ||
                  "Premium beauty product designed to enhance your everyday glow."}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-pink-100 p-4">
                  <Truck className="mb-2 text-pink-500" />
                  <h3 className="font-bold">Fast Delivery</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Quick shipping at your doorstep.
                  </p>
                </div>

                <div className="rounded-2xl border border-pink-100 p-4">
                  <ShieldCheck className="mb-2 text-pink-500" />
                  <h3 className="font-bold">Authentic</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    100% genuine beauty products.
                  </p>
                </div>

                <div className="rounded-2xl border border-pink-100 p-4">
                  <RotateCcw className="mb-2 text-pink-500" />
                  <h3 className="font-bold">Easy Return</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Hassle-free return support.
                  </p>
                </div>
              </div>

              {cartMessage && (
                <div className="mt-6 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-600">
                  <CheckCircle size={18} />
                  {cartMessage}
                </div>
              )}

              {wishlistMessage && (
                <div className="mt-6 flex items-center gap-2 rounded-xl bg-pink-50 px-4 py-3 text-sm font-semibold text-pink-600">
                  <Heart size={18} />
                  {wishlistMessage}
                </div>
              )}

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-pink-500 px-8 py-4 font-semibold text-white shadow-lg shadow-pink-100 hover:bg-pink-600"
                >
                  <ShoppingBag size={20} />
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={handleWishlist}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-8 py-4 font-semibold transition ${
                    wished
                      ? "border-pink-500 bg-pink-50 text-pink-500"
                      : "border-pink-200 text-pink-500 hover:bg-pink-50"
                  }`}
                >
                  <Heart size={20} fill={wished ? "currentColor" : "none"} />
                  {wished ? "Wishlisted" : "Wishlist"}
                </button>
              </div>

              <div className="mt-8 rounded-2xl bg-pink-50 p-5">
                <h3 className="font-bold text-slate-900">Product Details</h3>

                <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                  <p>
                    <span className="font-semibold text-slate-900">SKU:</span>{" "}
                    {product.sku || product._id}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-900">
                      Brand:
                    </span>{" "}
                    {productBrand}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-900">
                      Category:
                    </span>{" "}
                    {productCategory}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-900">
                      Stock:
                    </span>{" "}
                    {productStock}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ProductDetails;