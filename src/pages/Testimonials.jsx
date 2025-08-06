import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Riya Sharma",
    feedback: "The best tutor I've ever had. Helped me score top marks in math!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Aarav Mehta",
    feedback: "Very patient and knowledgeable. Highly recommend!",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Ishita Verma",
    feedback: "Concepts were made so simple and fun. I now love Science!",
    image: "https://randomuser.me/api/portraits/women/46.jpg",
  },
  {
    name: "Rohan Gupta",
    feedback: "Excellent teaching style, always available for doubts!",
    image: "https://randomuser.me/api/portraits/men/47.jpg",
  },
];

const Testimonials = () => (
  <section className="px-6 py-10 bg-gray-50">
    <h2 className="text-3xl font-semibold text-center mb-8">What Students Say</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className="bg-white rounded-lg shadow-md p-5 text-center hover:shadow-lg transition"
        >
          <div className="flex justify-center mb-3">
            <img
              src={t.image}
              alt={t.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-blue-600"
            />
          </div>
          <FaQuoteLeft className="text-blue-500 text-xl mx-auto mb-2" />
          <p className="text-sm text-gray-700 italic mb-3">"{t.feedback}"</p>
          <h4 className="font-semibold text-gray-800">{t.name}</h4>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
