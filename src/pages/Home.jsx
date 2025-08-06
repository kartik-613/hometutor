import { Link } from "react-router-dom";

const Home = () => (
  <section className="px-4 md:px-6 py-10 max-w-7xl mx-auto space-y-20">
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-900">Welcome to Home Tutoring</h1>
      <p className="text-lg text-gray-700 mb-6">Personalized, one-on-one learning to help students succeed in Math, Science, and English.</p>
      <Link to="/contact" className="inline-block bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-800 transition">Book a Free Demo</Link>
    </div>

    <div>
      <h2 className="text-3xl font-semibold mb-6 text-center text-blue-900">Subjects I Teach</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {[{ name: "Math", desc: "From basic concepts to advanced problem-solving." }, { name: "Science", desc: "Physics, Chemistry, and Biology simplified." }, { name: "English", desc: "Grammar, literature, and writing skills made easy." }].map((subject, idx) => (
          <div key={idx} className="border rounded p-6 shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2 text-blue-800">{subject.name}</h3>
            <p className="text-gray-600">{subject.desc}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="bg-gray-100 p-6 md:p-10 rounded shadow">
      <h2 className="text-3xl font-semibold mb-4 text-blue-900">Why Choose Me?</h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2">
        <li>Over 5 years of experience teaching students up to class 12</li>
        <li>Customized lesson plans for every student's needs</li>
        <li>Friendly, approachable, and patient teaching style</li>
        <li>Focus on concept clarity and confidence building</li>
        <li>Both Online & Offline sessions available</li>
      </ul>
    </div>

    <div>
      <h2 className="text-3xl font-semibold mb-6 text-center text-blue-900">What Students Say</h2>
      <div className="space-y-4 md:grid md:grid-cols-2 md:gap-6 md:space-y-0">
        <blockquote className="p-6 bg-gray-100 rounded shadow text-gray-800">
          <p className="italic">"The best tutor I've ever had. Helped me score top marks in math!"</p>
          <footer className="mt-2 text-right font-semibold">– Riya</footer>
        </blockquote>
        <blockquote className="p-6 bg-gray-100 rounded shadow text-gray-800">
          <p className="italic">"Very patient and knowledgeable. Highly recommend!"</p>
          <footer className="mt-2 text-right font-semibold">– Aarav</footer>
        </blockquote>
      </div>
    </div>

    <div className="text-center">
      <p className="text-lg text-gray-700 mb-4">Ready to take your learning to the next level?</p>
      <Link to="/contact" className="inline-block bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-800 transition">Get in Touch</Link>
    </div>
  </section>
);

export default Home;