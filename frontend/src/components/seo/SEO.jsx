import { Helmet } from "react-helmet-async";

const SITE_NAME = "GlamCart";
const SITE_URL = "http://localhost:5173";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

const SEO = ({
  title = "GlamCart | Online Fashion, Beauty & Lifestyle Store",
  description = "Shop trendy fashion, beauty, lifestyle, and accessories online at GlamCart. Discover premium products with a smooth shopping experience.",
  keywords = "GlamCart, online shopping, fashion, beauty, lifestyle, accessories, ecommerce Pakistan",
  url = SITE_URL,
  image = DEFAULT_IMAGE,
  type = "website",
  children,
}) => {
  const fullTitle = title.includes(SITE_NAME)
    ? title
    : `${title} | ${SITE_NAME}`;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook / WhatsApp */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Extra SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="GlamCart" />
      <meta name="theme-color" content="#ec4899" />

      {children}
    </Helmet>
  );
};

export default SEO;