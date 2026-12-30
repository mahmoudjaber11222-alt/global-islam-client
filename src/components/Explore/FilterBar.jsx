import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FilterBar({ data, selectedItem, onSelect, language, disabled }) {
  const [expanded, setExpanded] = useState(false);
  const ar = language === "ar";
  return (
    <div className="hs-topics" data-expanded={expanded}>
      <div className="hs-topic-heading">
        <span>{ar ? "مواضيع مقترحة" : "Suggested topics"}</span>
        <button type="button" aria-expanded={expanded} aria-controls="hadith-topics" onClick={() => setExpanded(!expanded)}>
          {expanded ? (ar ? "عرض أقل" : "Show less") : (ar ? "عرض الكل" : "View all")}
          <ChevronDown size={15} />
        </button>
      </div>
      <div id="hadith-topics" className="hs-chips">
        {data.map(({ icon: Icon, label, key }) => (
          <button type="button" key={key} disabled={disabled} aria-pressed={selectedItem === key}
            onClick={() => onSelect(key)}><Icon size={16} />{label}</button>
        ))}
      </div>
    </div>
  );
}
