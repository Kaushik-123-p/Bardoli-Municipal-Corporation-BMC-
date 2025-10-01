import { useState } from "react";

const Payments = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentType, setPaymentType] = useState("");
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !paymentType || !amount) {
      alert("Please fill all fields");
      return;
    }

    const paymentData = { name, email, paymentType, amount };
    console.log("Payment Submitted:", paymentData);

    setSubmitted(true);

    setName("");
    setEmail("");
    setPaymentType("");
    setAmount("");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
        Make a Payment
      </h2>

      {submitted && (
        <p className="text-green-600 text-center mb-4">
          Payment submitted successfully!
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 space-y-4"
      >
        <div>
          <label className="block mb-1 font-semibold">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Payment Type</label>
          <select
            value={paymentType}
            onChange={(e) => setPaymentType(e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option value="">Select Payment Type</option>
            <option value="water">Water Bill</option>
            <option value="property">Property Tax</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-800 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Payment
        </button>
      </form>
    </div>
  );
};

export default Payments;
