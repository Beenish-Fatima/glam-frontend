import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import SEO from "../components/seo/SEO";
import { useAuth } from "../context/AuthContext";

const SITE_URL = "http://localhost:5173";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Register | GlamCart"
        description="Create your GlamCart account to shop beauty, makeup, skincare, lifestyle products, manage your cart, wishlist, and orders."
        keywords="GlamCart register, create account, ecommerce signup, beauty shopping account, online shopping Pakistan"
        url={`${SITE_URL}/register`}
        image={`${SITE_URL}/og-image.jpg`}
        type="website"
      >
        <meta name="robots" content="noindex, nofollow" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Register | GlamCart",
            url: `${SITE_URL}/register`,
            description:
              "Create your GlamCart account to manage your shopping, cart, wishlist, and orders.",
          })}
        </script>
      </SEO>

      <div className="min-h-screen bg-blushLight flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-soft p-8">
          <div className="text-center mb-8">
            <h1 className="font-playfair text-4xl font-bold">
              <span className="text-blush italic">Glam</span>
              <span className="text-textDark italic">Cart</span>
            </h1>
            <p className="text-gray-500 mt-2">Create your GlamCart account</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-semibold" htmlFor="name">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                autoComplete="name"
                className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blush"
              />
            </div>

            <div>
              <label className="text-sm font-semibold" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blush"
              />
            </div>

            <div>
              <label className="text-sm font-semibold" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Create password"
                autoComplete="new-password"
                className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blush"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blush text-white py-3 rounded-xl font-semibold hover:bg-blushDark transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blush font-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;