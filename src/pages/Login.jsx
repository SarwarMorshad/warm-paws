import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Get the redirect path or default to home
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    // Sign in with email and password
    signInUser(email, password)
      .then((result) => {
        toast.success("Login successful!");
        // console.log("User logged in:", result.user);
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.error("Login error:", error);
        if (error.code === "auth/user-not-found") {
          setError("No account found with this email");
        } else if (error.code === "auth/wrong-password") {
          setError("Incorrect password");
        } else if (error.code === "auth/invalid-email") {
          setError("Invalid email address");
        } else if (error.code === "auth/invalid-credential") {
          setError("Invalid email or password");
        } else {
          setError("Login failed. Please try again.");
        }
        toast.error("Login failed!");
      });
  };

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => {
        toast.success("Login successful with Google!");
        // console.log("User logged in with Google:", result.user);
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.error("Google login error:", error);
        setError("Google login failed. Please try again.");
        toast.error("Google login failed!");
      });
  };

  return (
    <>
      <Helmet>
        <title>Login - WarmPaws</title>
        <meta
          name="description"
          content="Login to your WarmPaws account to access winter pet care services."
        />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="card bg-base-100 shadow-2xl border border-base-300">
            <div className="card-body p-6 sm:p-8">
              {/* Title */}
              <h2 className="text-3xl font-bold text-center text-primary mb-6">Login to WarmPaws</h2>

              {/* Error Message */}
              {error && (
                <div className="alert alert-error mb-4">
                  <span className="text-sm">{error}</span>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-4">
                {/* Email Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold mb-2">Email</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="input input-bordered focus:input-primary w-full"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                {/* Password Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold mb-2">Password</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="input input-bordered focus:input-primary w-full pr-10 "
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-accent hover:text-primary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Forgot Password Link */}
                <div className="text-right">
                  <Link
                    to="/forgot-password"
                    state={{ email: email }}
                    className="text-sm text-secondary hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {/* Login Button */}
                <button type="submit" className="btn btn-primary text-white w-full ">
                  Login
                </button>
              </form>

              {/* Divider */}
              <div className="divider my-4">OR</div>

              {/* Google Login Button */}
              <button onClick={handleGoogleLogin} className="btn btn-outline btn-primary w-full">
                <FaGoogle className="mr-2" />
                Continue with Google
              </button>

              {/* Signup Link */}
              <p className="text-center text-sm text-accent mt-4">
                Don't have an account?{" "}
                <Link to="/register" className="text-secondary font-semibold hover:underline">
                  Register
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
