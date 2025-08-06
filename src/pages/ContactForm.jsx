  import { useState } from "react";
  import { FaUser, FaEnvelope, FaCommentDots } from "react-icons/fa";

  const ContactForm = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
      setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();

      if (!formData.name || !formData.email || !formData.message) {
        alert("Please fill in all fields.");
        return;
      }

      // You can add email sending logic here (e.g., EmailJS or API)
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    };

    return (
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto space-y-5 bg-white p-6 rounded-lg shadow-md"
      >
        {submitted && (
          <p className="text-green-600 text-center font-semibold">Message sent successfully!</p>
        )}

        <div className="flex items-center border rounded px-3 py-2">
          <FaUser className="text-gray-500 mr-2" />
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full outline-none"
            required
          />
        </div>

        <div className="flex items-center border rounded px-3 py-2">
          <FaEnvelope className="text-gray-500 mr-2" />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full outline-none"
            required
          />
        </div>

        <div className="flex items-start border rounded px-3 py-2">
          <FaCommentDots className="text-gray-500 mt-1 mr-2" />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full outline-none resize-none"
            rows="5"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-blue-700 text-white px-4 py-2 rounded w-full hover:bg-blue-800 transition"
        >
          Send Message
        </button>
      </form>
    );
  };

  export default ContactForm;
