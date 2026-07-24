import { useState } from "react";
import useStaticText from "../hooks/useStaticText";
import logo from "../assets/logo.svg";
import { Link } from "react-router";
import { useTheme } from "../context/ThemeProvider";

function BaseFooter() {
  const { translatedText } = useStaticText();
  const { colors, isDark } = useTheme();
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
    { name: "Instagram", href: "https://instagram.com/yourpage" },
    { name: "YouTube", href: "https://youtube.com/@yourchannel" },
    { name: "Twitter / X", href: "https://x.com/yourpage" }
  ];

  const whatsappNumber = "+962778382986";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}`;

  // Theme-derived colors
  const footerBg = isDark ? colors.surface4 : colors.surface2;
  const footerBorder = colors.border;
  const textPrimary = colors.primary;
  const textSecondary = colors.secondary;
  const textMuted = colors.tertiary;
  const textFaint = colors.quaternary;
  const inputBg = isDark ? colors.background : colors.surface;
  const inputBorder = colors.border;
  const inputBorderFocus = colors.accent;
  const whatsappBg = colors.success;
  const whatsappHover = isDark ? "#6aaa6a" : "#3a8f3a";
  const submitBg = colors.accent;
  const submitHover = isDark ? "#e8b86a" : "#c49840";
  const submitText = isDark ? colors.background : "#ffffff";

  return (
    <footer
      className="mt-20 transition-colors duration-500"
      style={{
        backgroundColor: footerBg,
        borderTop: `1px solid ${footerBorder}`,
        color: textPrimary
      }}
    >
      {/* Top accent line */}
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(to right, transparent, ${colors.accent}60, transparent)`
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <img
            src={logo}
            alt="The Islam"
            className="h-14 w-auto object-contain mb-4 opacity-90"
          />
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: textMuted }}
          >
            {translatedText?.baseFooter?.logoB}
          </p>

          {/* WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02]"
            style={{
              backgroundColor: whatsappBg,
              color: "#ffffff",
              boxShadow: `0 4px 14px ${colors.success}40`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = whatsappHover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = whatsappBg;
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {translatedText?.baseFooter?.whatsapp}
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h3
            className="text-sm font-semibold uppercase tracking-wider mb-5"
            style={{ color: textSecondary }}
          >
            {translatedText?.baseFooter?.QA}
          </h3>
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  style={{ color: textMuted }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = colors.accent;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = textMuted;
                  }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3
            className="text-sm font-semibold uppercase tracking-wider mb-5"
            style={{ color: textSecondary }}
          >
            {translatedText?.baseFooter?.followUs}
          </h3>
          <ul className="space-y-3">
            {socialLinks.map((social, index) => (
              <li key={index}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm transition-colors duration-200 inline-flex items-center gap-2"
                  style={{ color: textMuted }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = colors.accent;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = textMuted;
                  }}
                >
                  <span
                    className="w-1 h-1 rounded-full"
                    style={{ backgroundColor: textFaint }}
                  />
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Form */}
        <div>
          <h3
            className="text-sm font-semibold uppercase tracking-wider mb-5"
            style={{ color: textSecondary }}
          >
            {translatedText?.baseFooter?.contact?.title}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              name="name"
              placeholder={translatedText?.baseFooter?.contact?.name}
              value={form.name}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all duration-200"
              style={{
                backgroundColor: inputBg,
                border: `1px solid ${inputBorder}`,
                color: textPrimary
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = inputBorderFocus;
                e.currentTarget.style.boxShadow = `0 0 0 3px ${colors.accentMuted}`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = inputBorder;
                e.currentTarget.style.boxShadow = "none";
              }}
              required
            />

            <input
              type="email"
              name="email"
              placeholder={translatedText?.baseFooter?.contact?.email}
              value={form.email}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all duration-200"
              style={{
                backgroundColor: inputBg,
                border: `1px solid ${inputBorder}`,
                color: textPrimary
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = inputBorderFocus;
                e.currentTarget.style.boxShadow = `0 0 0 3px ${colors.accentMuted}`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = inputBorder;
                e.currentTarget.style.boxShadow = "none";
              }}
              required
            />

            <textarea
              name="message"
              placeholder={translatedText?.baseFooter?.contact?.msg}
              value={form.message}
              onChange={handleChange}
              rows="3"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
              style={{
                backgroundColor: inputBg,
                border: `1px solid ${inputBorder}`,
                color: textPrimary
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = inputBorderFocus;
                e.currentTarget.style.boxShadow = `0 0 0 3px ${colors.accentMuted}`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = inputBorder;
                e.currentTarget.style.boxShadow = "none";
              }}
              required
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.01]"
              style={{
                backgroundColor: submitBg,
                color: submitText,
                boxShadow: `0 4px 14px ${colors.accent}30`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = submitHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = submitBg;
              }}
            >
              {translatedText?.baseFooter?.contact?.sendMsg}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="text-center py-5 text-xs"
        style={{
          borderTop: `1px solid ${footerBorder}`,
          color: textFaint
        }}
      >
        © {new Date().getFullYear()} — {translatedText?.baseFooter?.rsr}
      </div>
    </footer>
  );
}

export default BaseFooter;
