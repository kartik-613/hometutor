import { FaCalculator, FaFlask, FaBookOpen, FaLaptopCode } from "react-icons/fa";

const subjects = [
  {
    title: "Mathematics",
    description: "Covering Algebra, Geometry, Trigonometry, and Calculus for classes 5th to 12th.",
    icon: <FaCalculator className="text-3xl text-blue-700 mb-2" />,
  },
  {
    title: "Science",
    description: "Includes Physics, Chemistry, and Biology with practical understanding.",
    icon: <FaFlask className="text-3xl text-green-700 mb-2" />,
  },
  {
    title: "English & Grammar",
    description: "Focus on grammar, comprehension, writing skills, and spoken English.",
    icon: <FaBookOpen className="text-3xl text-purple-700 mb-2" />,
  },
  {
    title: "Computer Science",
    description: "Basics to advanced topics like coding, logic building, and programming.",
    icon: <FaLaptopCode className="text-3xl text-pink-700 mb-2" />,
  },
];

const Subjects = () => (
  <section className="px-6 py-10 bg-gray-50">
    <h2 className="text-3xl font-semibold text-center mb-8">Subjects Offered</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {subjects.map((subject, index) => (
        <div
          key={index}
          className="bg-white shadow-md p-5 rounded-lg text-center hover:shadow-lg transition"
        >
          {subject.icon}
          <h3 className="text-xl font-semibold mb-2">{subject.title}</h3>
          <p className="text-sm text-gray-600">{subject.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Subjects;
