const Home = () => {
  return (
    <div>
      <section className="bg-blue-800 text-white py-16 text-center">
        <h2 className="text-4xl font-bold">
          Welcome to Bardoli Municipal Corporation
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Your trusted partner in civic services, digital payments, and urban
          development.
        </p>
      </section>

      <section className="py-12 px-6">
        <h3 className="text-2xl font-bold text-center text-blue-800 mb-8">
          Our Key Services
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-blue-700">
              💧 Water Supply
            </h4>
            <p className="mt-2 text-gray-600">
              Manage and pay your water bills online.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-blue-700">
              🏠 Property Tax
            </h4>
            <p className="mt-2 text-gray-600">
              Easily pay your property taxes digitally.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-blue-700">
              🧹 Sanitation
            </h4>
            <p className="mt-2 text-gray-600">
              Register complaints regarding sanitation services.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
