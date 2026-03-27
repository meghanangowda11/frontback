import { useState } from "react";

function Form({ onSubmit }) {
  const [formData, setFormData] = useState({
    income: "",
    category: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="text-white min-h-screen p-20 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <section className="max-w-4xl mx-auto px-12 py-20">
        <div className="text-center " style={{ marginBottom: '4rem' }}>
          <h1 className="text-4xl font-bold mb-6 gradient-text">📝 Idea Submission Form</h1>
          <p className="text-xl text-gray-300">Tell us about your business idea to get a comprehensive analysis</p>
        </div>

        <div className="glassmorphism p-20 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-gray-200">Monthly Income</label>
              <input
                type="number"
                name="income"
                placeholder="Enter your monthly income (e.g., 50000)"
                value={formData.income}
                onChange={handleChange}
                className="w-full p-6 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
                required
              />
            </div>

            <div className="space-y-4">
              <label className="block text-lg font-semibold text-gray-200">Business Category</label>
              <input
                type="text"
                name="category"
                placeholder="Enter business category (e.g., Technology, Food, Healthcare)"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-6 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
                required
              />
            </div>

            <div className="pt-8">
              <button
                type="submit"
                className="w-full btn-primary py-6 text-xl font-semibold hover:scale-105 transition-transform duration-200"
              >
                Analyze My Idea
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );

export default Form;