import { useTheme } from "../../context/ThemeContext";

function KPICard({ name, value, detail }) {
  const { tokens } = useTheme();

  return (
    <div className="flex flex-col gap-2 w-full h-full">
      <p className={`text-xs uppercase tracking-[0.4em] ${tokens.textMuted}`}>
        {name}
      </p>
      <h3 className={`text-3xl font-semibold ${tokens.textPrimary}`}>
        {value ?? 0}
      </h3>
      {detail && (
        <p className={`text-sm ${tokens.textMuted}`}>{detail}</p>
      )}
    </div>
  );
}

export default KPICard;
