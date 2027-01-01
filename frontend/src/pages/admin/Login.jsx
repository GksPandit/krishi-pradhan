import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CircleX, Eye, EyeOff } from "lucide-react";
import logo from "../../assets/admin/logo.png";
import farm from "../../assets/admin/farm-illustration.png";

const inputClass =
  "h-11 w-full rounded-lg border border-green-900/10 bg-white/20 pl-3.5 pr-12 text-sm outline-none placeholder:text-gray-500 focus:border-[#2c5d3b] focus:ring-2 focus:ring-green-700/10";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    // FRONTEND DEMO ONLY.
    // Replace this section with your real authentication API.
    setTimeout(() => navigate("/admin"), 700);
  };

  return (
    <div className="admin-theme flex min-h-screen flex-col bg-[#ecfdee] text-[#203126]">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 pt-7 lg:px-12">
        <img src={logo} alt="Krishi Pradhan logo" className="h-11 w-auto" />
        <div className="font-heading leading-tight">
          <p className="text-lg text-[#4d8a63]">Krishi Pradhan</p>
          <p className="text-xs font-semibold text-[#6ba283]">Global Trade Panel</p>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:pr-20">
        <div className="mx-auto w-full max-w-[360px] bg-[radial-gradient(closest-side,#e1f6ee,transparent)]">
          <h1 className="text-[40px] font-bold leading-tight text-[#2c5d3b]">Login</h1>
          <p className="mt-2 text-sm text-gray-500">
            Please fill your detail to access your account.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-12">
            <label htmlFor="email" className="block text-xs font-medium">
              Email
            </label>
            <div className="relative mt-2">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="youremail@example.com"
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => setEmail("")}
                aria-label="Clear email"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#2c5d3b]"
              >
                <CircleX size={18} />
              </button>
            </div>

            <label htmlFor="password" className="mt-5 block text-xs font-medium">
              Password
            </label>
            <div className="relative mt-2">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#2c5d3b]"
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 text-xs">
              <label className="flex cursor-pointer items-center gap-2 pl-1 text-gray-600">
                <input type="checkbox" className="size-4 accent-[#2c5d3b]" />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => setError("Password recovery needs backend integration.")}
                className="font-medium text-[#d9114f] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {error && (
              <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 h-11 w-full rounded-lg bg-[#2c5d3b] text-sm font-medium text-white hover:bg-[#17462b] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-8 text-center">
            <Link to="/" className="text-sm font-medium text-[#2c5d3b] underline underline-offset-4">
              Applicant login
            </Link>
          </p>
        </div>

        <img
          src={farm}
          alt="Tractor working in a green field under a blue sky"
          className="mx-auto hidden w-full max-w-[686px] lg:block"
        />
      </div>
    </div>
  );
}
