import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";

const ForgotPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  // Get email from login page if available
  const [email, setEmail] = useState(location.state?.email || "");
  const [loading, setLoading] = useState(false);

  const handleResetPassword = (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate email
    if (!email.trim()) {
      toast.error("Please enter your email address!");
      setLoading(false);
      return;
    }

    // Send password reset email
    resetPassword(email)
      .then(() => {
        toast.success("Password reset email sent! Check your inbox.");
        setLoading(false);

        // Redirect to Gmail after 2 seconds
        setTimeout(() => {
          window.open("https://mail.google.com", "_blank");
          navigate("/login");
        }, 2000);
      })
      .catch((error) => {
        console.error("Password reset error:", error);
        setLoading(false);

        if (error.code === "auth/user-not-found") {
          toast.error("No account found with this email!");
        } else if (error.code === "auth/invalid-email") {
          toast.error("Invalid email address!");
        } else {
          toast.error("Failed to send reset email. Please try again.");
        }
      });
  };

  return (
    <>
      <Helmet>
        <title>Forgot Password - WarmPaws</title>
        <meta name="description" content="Reset your WarmPaws account password." />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4">
        <div className="card w-full max-w-md bg-base-100 shadow-2xl">
          <div className="card-body">
            {/* Title */}
            <h2 className="text-3xl font-bold text-center text-primary mb-2">Forgot Password?</h2>
            <p className="text-center text-accent mb-6">
              Enter your email address and we'll send you a link to reset your password.
            </p>

            {/* Reset Password Form */}
            <form onSubmit={handleResetPassword}>
              {/* Email Field */}
              <div className="form-control mb-6">
                <label className="label">
                  <span className="label-text font-semibold mb-2">Email Address</span>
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

              {/* Reset Button */}
              <button type="submit" className="btn btn-primary text-white w-full mb-4" disabled={loading}>
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Sending...
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </button>
            </form>

            {/* Info Alert */}
            <div className="alert alert-info">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="stroke-current shrink-0 w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              <div className="text-sm">
                <p>• Check your spam folder if you don't see the email</p>
              </div>
            </div>

            {/* Divider */}
            <div className="divider">OR</div>

            {/* Back to Login Link */}
            <p className="text-center text-sm text-accent">
              Remember your password?{" "}
              <Link to="/login" className="text-secondary font-semibold hover:underline">
                Back to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
