import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import ContactForm from './ContactForm';

const Contact = () => (
  <section className="px-6 py-10 bg-gray-50">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6 text-center text-blue-900">Get In Touch</h2>

      <p className="text-center mb-8 text-gray-700">
        I’d love to hear from you! Whether you have a question about subjects, scheduling, or anything else,
        feel free to reach out using the form or contact details below.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <ContactForm />

        {/* Contact Info */}
        <div className="space-y-6 text-gray-700">
          <div className="flex items-start space-x-4">
            <FaPhoneAlt className="text-blue-700 mt-1" />
            <div>
              <h4 className="font-semibold">Phone</h4>
              <p>+91 75093 77499</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <FaEnvelope className="text-blue-700 mt-1" />
            <div>
              <h4 className="font-semibold">Email</h4>
              <p>kartikupadhyay613@gmail.com</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <FaMapMarkerAlt className="text-blue-700 mt-1" />
            <div>
              <h4 className="font-semibold">Location</h4>
              <p>Bhopal, Madhya Pradesh, India</p>
            </div>
          </div>

          {/* Optional: Map or illustration */}
          <img
            src="https://via.placeholder.com/400x200"
            alt="Map location"
            className="rounded shadow-md"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
