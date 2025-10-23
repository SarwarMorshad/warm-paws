import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaGoogle, FaEye, FaEyeSlash, FaCheck, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";

const Register = () => {
  const { createUser, signInWithGoogle, updateUserProfile } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [passwordFocused, setPasswordFocused] = useState(false);

  // Password validation state
  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
  });

  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Real-time password validation
    if (name === "password") {
      setPasswordValidation({
        minLength: value.length >= 6,
        hasUpperCase: /[A-Z]/.test(value),
        hasLowerCase: /[a-z]/.test(value),
      });
    }

    // Clear error for this field when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  // Password validation
  const validatePassword = (password) => {
    const errors = [];

    if (password.length < 6) {
      errors.push("Password must be at least 6 characters long");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("Password must contain at least one uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
      errors.push("Password must contain at least one lowercase letter");
    }

    return errors;
  };

  // Handle form submission
  const handleRegister = (e) => {
    e.preventDefault();
    setErrors({});

    // Validate all fields
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }
    if (!formData.photoURL.trim()) {
      newErrors.photoURL = "Photo URL is required";
    }

    // Password validation
    const passwordErrors = validatePassword(formData.password);
    if (passwordErrors.length > 0) {
      newErrors.password = passwordErrors.join(". ");
    }

    // If there are validation errors, show them and stop
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Create user with email and password
    createUser(formData.email, formData.password)
      .then((result) => {
        // Update user profile with name and photo
        updateUserProfile(formData.name, formData.photoURL)
          .then(() => {
            toast.success("Registration successful! Welcome to WarmPaws!");
            navigate("/");
          })
          .catch((error) => {
            console.error("Profile update error:", error);
            toast.error("Registration successful, but profile update failed");
            navigate("/");
          });
      })
      .catch((error) => {
        console.error("Registration error:", error);
        if (error.code === "auth/email-already-in-use") {
          setErrors({ email: "This email is already registered" });
          toast.error("Email already in use!");
        } else if (error.code === "auth/invalid-email") {
          setErrors({ email: "Invalid email address" });
          toast.error("Invalid email!");
        } else if (error.code === "auth/weak-password") {
          setErrors({ password: "Password is too weak" });
          toast.error("Weak password!");
        } else {
          toast.error("Registration failed. Please try again.");
        }
      });
  };

  // Handle Google signup
  const handleGoogleSignup = () => {
    signInWithGoogle()
      .then((result) => {
        toast.success("Registration successful with Google!");
        navigate("/");
      })
      .catch((error) => {
        console.error("Google signup error:", error);
        toast.error("Google signup failed!");
      });
  };

  return (
    <>
      <Helmet>
        <title>Register - WarmPaws</title>
        <meta
          name="description"
          content="Create your WarmPaws account and get access to premium winter pet care services."
        />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="card bg-base-100 shadow-2xl border border-base-300">
            <div className="card-body p-6 sm:p-8">
              {/* Title */}
              <h2 className="text-3xl font-bold text-center text-primary mb-6">Create Your Account</h2>

              {/* Register Form */}
              <form onSubmit={handleRegister} className="space-y-4">
                {/* Name Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold mb-2">Name</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    className={`input input-bordered focus:input-primary w-full ${
                      errors.name ? "input-error" : ""
                    }`}
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.name}</span>
                    </label>
                  )}
                </div>

                {/* Email Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold mb-2">Email</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className={`input input-bordered focus:input-primary w-full ${
                      errors.email ? "input-error" : ""
                    }`}
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.email}</span>
                    </label>
                  )}
                </div>

                {/* Photo URL Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold mb-2">Photo URL</span>
                  </label>
                  <input
                    type="url"
                    name="photoURL"
                    placeholder="Enter photo URL"
                    className={`input input-bordered focus:input-primary w-full ${
                      errors.photoURL ? "input-error" : ""
                    }`}
                    value={formData.photoURL}
                    onChange={handleChange}
                  />
                  {errors.photoURL && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.photoURL}</span>
                    </label>
                  )}
                </div>

                {/* Password Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold mb-2">Password</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      className={`input input-bordered focus:input-primary w-full pr-10 ${
                        errors.password ? "input-error" : ""
                      }`}
                      value={formData.password}
                      onChange={handleChange}
                      onFocus={() => setPasswordFocused(true)}
                      onBlur={() => setPasswordFocused(false)}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-accent hover:text-primary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                    </button>
                  </div>

                  {/* Interactive Password Validation */}
                  {(passwordFocused || formData.password) && (
                    <div className="mt-3 p-3 bg-base-200 rounded-lg space-y-2">
                      <p className="text-xs font-semibold text-primary mb-2">Password must contain:</p>

                      {/* Minimum Length */}
                      <div className="flex items-center gap-2">
                        {passwordValidation.minLength ? (
                          <FaCheck className="text-success text-sm" />
                        ) : (
                          <FaTimes className="text-error text-sm" />
                        )}
                        <span
                          className={`text-xs ${
                            passwordValidation.minLength ? "text-success font-semibold" : "text-accent"
                          }`}
                        >
                          At least 6 characters
                        </span>
                      </div>

                      {/* Uppercase Letter */}
                      <div className="flex items-center gap-2">
                        {passwordValidation.hasUpperCase ? (
                          <FaCheck className="text-success text-sm" />
                        ) : (
                          <FaTimes className="text-error text-sm" />
                        )}
                        <span
                          className={`text-xs ${
                            passwordValidation.hasUpperCase ? "text-success font-semibold" : "text-accent"
                          }`}
                        >
                          One uppercase letter (A-Z)
                        </span>
                      </div>

                      {/* Lowercase Letter */}
                      <div className="flex items-center gap-2">
                        {passwordValidation.hasLowerCase ? (
                          <FaCheck className="text-success text-sm" />
                        ) : (
                          <FaTimes className="text-error text-sm" />
                        )}
                        <span
                          className={`text-xs ${
                            passwordValidation.hasLowerCase ? "text-success font-semibold" : "text-accent"
                          }`}
                        >
                          One lowercase letter (a-z)
                        </span>
                      </div>
                    </div>
                  )}

                  {errors.password && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.password}</span>
                    </label>
                  )}
                </div>

                {/* Register Button */}
                <button type="submit" className="btn btn-primary text-white w-full">
                  Register
                </button>
              </form>

              {/* Divider */}
              <div className="divider my-4">OR</div>

              {/* Google Signup Button */}
              <button onClick={handleGoogleSignup} className="btn btn-outline btn-primary w-full">
                <FaGoogle className="mr-2" />
                Continue with Google
              </button>

              {/* Login Link */}
              <p className="text-center text-sm text-accent mt-4">
                Already have an account?{" "}
                <Link to="/login" className="text-secondary font-semibold hover:underline">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
