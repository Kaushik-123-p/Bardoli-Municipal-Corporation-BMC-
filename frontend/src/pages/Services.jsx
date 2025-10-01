import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: "Water Supply",
      description: "Manage and pay your water bills.",
      type: "payment",
    },
    {
      title: "Property Tax",
      description: "Pay your property taxes online.",
      type: "payment",
    },
    {
      title: "Sanitation",
      description: "Report sanitation issues and complaints.",
      type: "complaint",
    },
  ];

  const handleClick = (type) => {
    if (type === "payment") {
      navigate("/payments");
    } else if (type === "complaint") {
      navigate("/complaints");
    }
  };

  return (
    <div className="py-12 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">
        Our Services
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-blue-700">
              {service.title}
            </h3>
            <p className="mt-2 text-gray-600">{service.description}</p>
            <button
              onClick={() => handleClick(service.type)}
              className="mt-4 bg-blue-800 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
            >
              {service.type === "payment" ? "Pay Now" : "Submit Complaint"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
