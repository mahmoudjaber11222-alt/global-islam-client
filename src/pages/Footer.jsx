import { useState } from "react";
import useStaticText from "../hooks/useStaticText";
import logo from "../assets/logo.svg";
// import { Link } from "lucide-react";
import { Link } from "react-router";
function BaseFooter() {
  const { translatedText } = useStaticText();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Contact Form Message from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:theislam@theislam.us?subject=${subject}&body=${body}`;
  };

  const links = [
    { name: translatedText?.navbar?.routes?.home, href: "/home" },
    { name: translatedText?.navbar?.routes?.prayers, href: "/prayers" },
    { name: translatedText?.navbar?.routes?.quran, href: "/quran" },
    { name: translatedText?.navbar?.routes?.athkar, href: "/mentions" },
    { name: translatedText?.navbar?.routes?.dashboard, href: "/signin" },
    {
      name: translatedText?.navbar?.routes?.aiAssistant,
      href: "/global-islam-ai"
    }
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://instagram.com/yourpage"
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@yourchannel"
    },
    {
      name: "Twitter / X",
      href: "https://x.com/yourpage"
    }
  ];

  // Mock WhatsApp number
  const whatsappNumber = "+962778382986";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}`;

  return (
    <footer className="bg-gray-950 text-gray-200 mt-20 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <img
            src={logo}
            alt="The Islam"
            className="
      lg:h-45
    md:w-35
    sm:25
    h-15
    object-contain
    animate-glow
  "
          />
          <p className="text-sm text-gray-400 leading-relaxed">
            {translatedText?.baseFooter?.logoB}
          </p>
          {/* WhatsApp */}
          <div className="mt-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition"
            >
              {translatedText?.baseFooter?.whatsapp}
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-medium mb-3">
            {" "}
            {translatedText?.baseFooter?.QA}
          </h3>
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.name}>
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-gray-400 hover:text-white transition"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-medium mb-3">
            {translatedText?.baseFooter?.followUs}
          </h3>
          <ul className="space-y-2">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <Link
                  key={social?.name}
                  // href={social.href}
                  to={"/"}
                  // target="_blank"
                  // rel="noreferrer"
                  className="text-gray-400 hover:text-white transition"
                >
                  {social.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="text-lg font-medium mb-3">
            {translatedText?.baseFooter?.contact?.title}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              name="name"
              placeholder={translatedText?.baseFooter?.contact?.name}
              value={form.name}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
              required
            />

            <input
              type="email"
              name="email"
              placeholder={translatedText?.baseFooter?.contact?.email}
              value={form.email}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
              required
            />

            <textarea
              name="message"
              placeholder={translatedText?.baseFooter?.contact?.msg}
              value={form.message}
              onChange={handleChange}
              rows="3"
              className="w-full p-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-white"
              required
            />

            <button
              type="submit"
              className="w-full bg-white text-black py-2 rounded hover:bg-gray-300 transition"
            >
              {translatedText?.baseFooter?.contact?.sendMsg}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 text-center py-4 text-xs text-gray-500">
        © {new Date().getFullYear()}
        {" - "}
        {translatedText?.baseFooter?.rsr}
      </div>
    </footer>
  );
}

export default BaseFooter;
