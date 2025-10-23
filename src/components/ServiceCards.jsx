import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ServiceCards = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setServices(data.services))
      .catch((error) => console.error("Error fetching services:", error));
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-10" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Popular Winter Care Services</h2>
        <p className="text-accent max-w-2xl mx-auto">
          Browse our selection of premium winter care services designed to keep your pets comfortable,
          healthy, and happy during the cold season.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={service.serviceId}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 hover:border-secondary"
          >
            <figure className="h-48 overflow-hidden">
              <img
                src={service.image}
                alt={service.serviceName}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title text-xl text-primary">{service.serviceName}</h3>
              <p className="text-sm text-accent mb-2">by {service.providerName}</p>

              <div className="flex items-center gap-2 mb-2">
                <div className="badge badge-secondary text-white">{service.category}</div>
                <div className="flex items-center gap-1">
                  <span className="text-secondary">⭐</span>
                  <span className="font-semibold text-primary">{service.rating}</span>
                </div>
              </div>

              <p className="text-accent line-clamp-2">{service.description}</p>

              <div className="divider my-2"></div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-secondary">${service.price}</span>
                <span className="text-sm text-accent">{service.slotsAvailable} slots available</span>
              </div>

              <div className="card-actions justify-end mt-4">
                <Link
                  to={`/service/${service.serviceId}`}
                  className="btn btn-primary text-white w-full hover:bg-secondary transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceCards;
