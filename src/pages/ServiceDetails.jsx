import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    // Fetch service data
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const foundService = data.services.find((s) => s.serviceId === parseInt(id));
        if (foundService) {
          setService(foundService);
        } else {
          toast.error("Service not found!");
          navigate("/");
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching service:", error);
        toast.error("Failed to load service details");
        setLoading(false);
      });
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      toast.error("Please fill in all fields!");
      return;
    }

    // Show success message
    toast.success(`Booking confirmed for ${service.serviceName}!`);

    // Clear form
    setFormData({
      name: "",
      email: "",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-accent">Service not found</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{service.serviceName} - WarmPaws</title>
        <meta name="description" content={service.description} />
      </Helmet>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Service Details Card */}
          <div className="card lg:card-side bg-base-100 shadow-2xl border border-base-300">
            <figure className="lg:w-1/2">
              <img src={service.image} alt={service.serviceName} className="w-full h-full object-cover" />
            </figure>
            <div className="card-body lg:w-1/2">
              <h1 className="card-title text-3xl font-bold text-primary mb-4">{service.serviceName}</h1>

              {/* Category and Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="badge badge-secondary text-white badge-lg">{service.category}</div>
                <div className="flex items-center gap-1">
                  <span className="text-secondary text-xl">⭐</span>
                  <span className="text-xl font-bold text-primary">{service.rating}</span>
                </div>
              </div>

              {/* Provider Info */}
              <div className="mb-4">
                <p className="text-accent">
                  <span className="font-semibold text-primary">Provider:</span> {service.providerName}
                </p>
                <p className="text-accent">
                  <span className="font-semibold text-primary">Email:</span> {service.providerEmail}
                </p>
              </div>

              {/* Description */}
              <p className="text-accent mb-4">{service.description}</p>

              <div className="divider"></div>

              {/* Price and Slots */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-accent">Price</p>
                  <p className="text-3xl font-bold text-secondary">${service.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-accent">Available Slots</p>
                  <p className="text-2xl font-bold text-primary">{service.slotsAvailable}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="card bg-base-100 shadow-xl border border-base-300 mt-8">
            <div className="card-body">
              <h2 className="card-title text-2xl font-bold text-primary mb-4">Book This Service</h2>

              <form onSubmit={handleBooking} className="space-y-4">
                {/* Name Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Your Name</span>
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

                {/* Email Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Your Email</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="input input-bordered focus:input-primary w-full"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Book Now Button */}
                <button type="submit" className="btn btn-primary text-white w-full btn-lg mt-6">
                  Book Now
                </button>
              </form>
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center mt-8">
            <button onClick={() => navigate("/")} className="btn btn-outline btn-primary">
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceDetails;
