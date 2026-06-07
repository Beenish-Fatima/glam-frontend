import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import SEO from "../components/seo/SEO";
import { useAuth } from "../context/AuthContext";

const SITE_URL = "http://localhost:5173";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const redirectPath = location.state?.from || "/admin/dashboard";

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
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
      await login(form);
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Login | GlamCart"
        description="Login to your GlamCart account to manage your orders, wishlist, cart, and admin dashboard access."
        keywords="GlamCart login, customer login, admin login, ecommerce login, online shopping account"
        url={`${SITE_URL}/login`}
        image={`${SITE_URL}/og-image.jpg`}
        type="website"
      >
        <meta name="robots" content="noindex, nofollow" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Login | GlamCart",
            url: `${SITE_URL}/login`,
            description:
              "Login to your GlamCart account to manage your shopping experience.",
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
            <p className="text-gray-500 mt-2">Login to your account</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
              <div className="relative mt-2">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 outline-none focus:border-blush"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blush text-white py-3 rounded-xl font-semibold hover:bg-blushDark transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blush font-semibold">
              Register
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;