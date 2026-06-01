import { Link } from "react-router";

export default function RenderButton(item, t) {
  const variantMap = {
    primary: t.primaryBtn,
    secondary: t.secondaryBtn,
    neutral: t.neutralBtn
  };

  const fillMap = {
    primary: t.fillPrimary,
    secondary: t.fillSecondary,
    neutral: t.fillNeutral
  };

  return (
    <Link
      to={item.href}
      key={item.href}
      className={`group relative px-6 py-3 w-full max-w-sm rounded-xl overflow-hidden backdrop-blur-md shadow-sm tracking-wide font-medium border ${variantMap[item.variant]}`}
    >
      <span className="relative z-10">{item.label}</span>

      <span
        className={`absolute inset-0 ${fillMap[item.variant]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />
    </Link>
  );
}
