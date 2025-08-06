import AkhilNagar from '../assets/AkhilNagar.jpeg'

const About = () => (
  <section className="px-6 py-10 bg-gray-50">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6 text-center">About Me</h2>
      <div className="flex flex-col md:flex-row items-center gap-10">
        <img
          src={AkhilNagar}
          alt="Tutor Profile"
          className="rounded-lg shadow-lg w-72 h-72 object-cover"
        />
        <div>
          <p className="mb-4 text-gray-700 text-lg">
            Hello! I'm an experienced and passionate home tutor with over <strong>5 years</strong> of teaching students from <strong>Class 1 to 12</strong>. I specialize in subjects like <strong>Math, Science, and English</strong>. My teaching methods are tailored to each student's learning style, ensuring clarity, confidence, and results.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-800">
            <li><strong>Qualification:</strong> Master of Computer Applications (MCA), BSc in Computer Science</li>
            <li><strong>Experience:</strong> 5+ Years in Home & Online Tutoring</li>
            <li><strong>Certifications:</strong> Online Teaching Methodology (Coursera), STEM Tutor Program</li>
            <li><strong>Teaching Style:</strong> Interactive, Concept-Based Learning with Visual Aids</li>
          </ul>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-4 text-center">Highlights of My Tutoring Journey</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded shadow p-5 text-center">
            <div className="text-4xl mb-2">👩‍🏫</div>
            <h4 className="font-semibold text-xl">100+ Students Taught</h4>
            <p className="text-sm text-gray-600">Across all subjects and grade levels</p>
          </div>
          <div className="bg-white rounded shadow p-5 text-center">
            <div className="text-4xl mb-2">📈</div>
            <h4 className="font-semibold text-xl">85% Score Improvement</h4>
            <p className="text-sm text-gray-600">In exams & class performance</p>
          </div>
          <div className="bg-white rounded shadow p-5 text-center">
            <div className="text-4xl mb-2">🏆</div>
            <h4 className="font-semibold text-xl">Top Rated Tutor</h4>
            <p className="text-sm text-gray-600">Loved by students & parents alike</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
