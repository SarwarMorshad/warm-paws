import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";

const MyProfile = () => {
  const { user, updateUserProfile, setUser } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    photoURL: user?.photoURL || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate inputs
    if (!formData.name.trim()) {
      toast.error("Name cannot be empty!");
      setLoading(false);
      return;
    }

    if (!formData.photoURL.trim()) {
      toast.error("Photo URL cannot be empty!");
      setLoading(false);
      return;
    }

    // Update profile
    updateUserProfile(formData.name, formData.photoURL)
      .then(() => {
        // Update the user state manually to reflect changes immediately
        setUser({
          ...user,
          displayName: formData.name,
          photoURL: formData.photoURL,
        });

        toast.success("Profile updated successfully!");
        setLoading(false);
        setIsEditing(false); // Exit edit mode
      })
      .catch((error) => {
        console.error("Update profile error:", error);
        toast.error("Failed to update profile. Please try again.");
        setLoading(false);
      });
  };

  const handleCancelEdit = () => {
    // Reset form to original user data
    setFormData({
      name: user?.displayName || "",
      photoURL: user?.photoURL || "",
    });
    setIsEditing(false);
  };

  return (
    <>
      <Helmet>
        <title>My Profile - WarmPaws</title>
        <meta
          name="description"
          content="Manage your WarmPaws account profile and update your information."
        />
      </Helmet>
      <div className="min-h-screen bg-base-200 py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="card bg-base-100 shadow-2xl border border-base-300">
            <div className="card-body p-6 sm:p-8">
              {/* Title */}
              <h2 className="text-3xl font-bold text-center text-primary mb-8">
                {isEditing ? "Update Profile" : "My Profile"}
              </h2>

              {/* Profile Picture */}
              <div className="flex justify-center mb-6">
                <div className="avatar">
                  <div className="w-32 rounded-full ring ring-secondary ring-offset-base-100 ring-offset-4">
                    <img
                      src={
                        isEditing
                          ? formData.photoURL ||
                            "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                          : user?.photoURL ||
                            "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                      }
                      alt={user?.displayName || "User"}
                      onError={(e) => {
                        e.target.src =
                          "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp";
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* View Mode */}
              {!isEditing ? (
                <>
                  {/* User Information */}
                  <div className="space-y-4">
                    {/* Name */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-primary mb-2">Name</span>
                      </label>
                      <div className="input input-bordered flex items-center bg-base-200 w-full">
                        {user?.displayName || "Not provided"}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-primary mb-2">Email</span>
                      </label>
                      <div className="input input-bordered flex items-center bg-base-200 w-full">
                        {user?.email || "Not provided"}
                      </div>
                    </div>

                    {/* Photo URL */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-primary mb-2">Photo URL</span>
                      </label>
                      <div className="border border-base-300 rounded-lg bg-base-200 p-3 text-sm w-full max-h-20 overflow-y-auto break-all">
                        {user?.photoURL || "Not provided"}
                      </div>
                    </div>
                  </div>

                  <div className="divider"></div>

                  {/* Update Profile Button */}
                  <div className="card-actions justify-center mt-6">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="btn btn-primary text-white btn-wide"
                    >
                      Update Profile
                    </button>
                  </div>

                  {/* Back to Home Button */}
                  <div className="text-center mt-4">
                    <Link to="/" className="btn btn-outline btn-primary">
                      ← Back to Home
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  {/*  Update Form */}
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    {/* Name Field */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-primary mb-2">Name</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        className="input input-bordered focus:input-primary w-full"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Photo URL Field */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-primary mb-2">Photo URL</span>
                      </label>
                      <input
                        type="url"
                        name="photoURL"
                        placeholder="Enter photo URL"
                        className="input input-bordered focus:input-primary w-full"
                        value={formData.photoURL}
                        onChange={handleChange}
                        required
                      />
                      <label className="label">
                        <span className="label-text-alt text-accent">
                          Enter a valid image URL (e.g., https://example.com/image.jpg)
                        </span>
                      </label>
                    </div>

                    {/* Current Email (Read-only) */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold text-primary mb-2">
                          Email (Cannot be changed)
                        </span>
                      </label>
                      <input
                        type="email"
                        className="input input-bordered bg-base-200 w-full"
                        value={user?.email || ""}
                        disabled
                      />
                    </div>

                    <div className="divider"></div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button type="submit" className="btn btn-primary text-white flex-1" disabled={loading}>
                        {loading ? (
                          <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Updating...
                          </>
                        ) : (
                          "Save Changes"
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="btn btn-outline btn-primary flex-1"
                        disabled={loading}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>

                  {/* Help Alert */}
                  <div className="alert alert-info mt-6">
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
                      <p>• Email address cannot be changed</p>
                      <p>• Changes will reflect immediately</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Account Info Card - Only show in view mode */}
          {!isEditing && (
            <div className="card bg-base-100 shadow-xl border border-base-300 mt-6">
              <div className="card-body">
                <h3 className="card-title text-xl text-primary mb-4">Account Information</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold text-primary">User ID:</span>{" "}
                    <span className="text-accent break-all">{user?.uid}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-primary">Email Verified:</span>{" "}
                    <span className={user?.emailVerified ? "text-success" : "text-warning"}>
                      {user?.emailVerified ? "Yes ✓" : "No ✗"}
                    </span>
                  </p>
                  <p>
                    <span className="font-semibold text-primary">Account Created:</span>{" "}
                    <span className="text-accent">
                      {user?.metadata?.creationTime
                        ? new Date(user.metadata.creationTime).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </p>
                  <p>
                    <span className="font-semibold text-primary">Last Login:</span>{" "}
                    <span className="text-accent">
                      {user?.metadata?.lastSignInTime
                        ? new Date(user.metadata.lastSignInTime).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyProfile;
