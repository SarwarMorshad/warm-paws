import { useEffect, useState } from "react";

const WinterCareTips = () => {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setTips(data.winterTips))
      .catch((error) => console.error("Error fetching winter tips:", error));
  }, []);

  return (
    <div className="bg-base-200 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Winter Care Tips for Pets</h2>
          <p className="text-accent max-w-2xl mx-auto">
            Essential tips to keep your furry friends safe and comfortable during the cold winter months.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, index) => (
            <div
              key={tip.id}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-base-300 hover:border-secondary"
            >
              <div className="card-body items-center text-center">
                <div className="text-6xl mb-4">{tip.icon}</div>
                <h3 className="card-title text-xl mb-2 text-primary">{tip.title}</h3>
                <p className="text-accent">{tip.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WinterCareTips;
