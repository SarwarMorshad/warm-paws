import { useEffect, useState } from "react";

const ExpertVets = () => {
  const [vets, setVets] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setVets(data.vets))
      .catch((error) => console.error("Error fetching vets:", error));
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-10" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Meet Our Expert Vets</h2>
        <p className="text-accent max-w-2xl mx-auto">
          Our team of experienced veterinarians is dedicated to providing the best winter care for your
          beloved pets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {vets.map((vet, index) => (
          <div
            key={vet.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 hover:border-secondary"
          >
            <figure className="px-4 pt-4">
              <img src={vet.image} alt={vet.name} className="rounded-xl h-48 w-full object-cover" />
            </figure>
            <div className="card-body items-center text-center">
              <h3 className="card-title text-lg text-primary">{vet.name}</h3>
              <p className="text-secondary font-semibold">{vet.specialty}</p>
              <div className="badge badge-outline border-secondary text-secondary">{vet.experience}</div>
              <p className="text-sm text-accent mt-2">{vet.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpertVets;
