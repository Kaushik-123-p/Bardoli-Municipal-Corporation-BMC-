const About = () => {
  const infoCards = [
    {
      title: "Our Mission",
      description:
        "To provide efficient civic services and improve the quality of life for all citizens of Bardoli.",
    },
    {
      title: "Our Vision",
      description:
        "To become a model municipal corporation using technology and citizen-friendly services.",
    },
    {
      title: "Our Services",
      description:
        "Water supply, property tax management, sanitation, waste management, and more.",
    },
  ];

  return (
    <div className="py-12 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">
        About Bardoli Municipal Corporation
      </h2>

      <p className="text-center text-gray-700 mb-10">
        Bardoli Municipal Corporation is committed to providing quality services
        and improving civic infrastructure for the citizens of Bardoli. We focus
        on transparency, efficiency, and citizen satisfaction.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {infoCards.map((card, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-blue-700">
              {card.title}
            </h3>
            <p className="mt-2 text-gray-600">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
