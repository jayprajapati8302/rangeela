import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact-section"
      className="min-h-screen flex items-center justify-center bg-white"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 px-6">
        {/* ================= LEFT CONTENT ================= */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
            Get In <span className="text-[#D34A34]">Touch</span>
          </h2>

          <p className="text-gray-600 mb-8 max-w-md">
            Have questions about our products or need a quote? Our team is ready
            to assist you. Contact us today for expert advice and reliable
            solutions.
          </p>

          <div className="space-y-5 text-gray-700">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-[#D34A34] text-lg mt-1" />
              <p>123 Industrial Area, Ahmedabad, Gujarat 380001</p>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-[#D34A34] text-lg" />
              <p>+91 XXXX XXX XXX</p>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-[#D34A34] text-lg" />
              <p>info@rangeelaengitech.com</p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT FORM ================= */}
        <div className="bg-white shadow-xl rounded-xl p-8">
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#D34A34]"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#D34A34]"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#D34A34]"
            />

            <select className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#D34A34] text-gray-500">
              <option>Select Subject</option>
              <option>Product Inquiry</option>
              <option>Quote Request</option>
              <option>Technical Support</option>
              <option>Other</option>
            </select>

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-orange-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-[#D34A34] text-white font-semibold py-3 rounded-md hover:bg-orange-700 transition"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
