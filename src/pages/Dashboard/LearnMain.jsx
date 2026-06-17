import { useState } from "react";
import LearnView from "./LearnView";
import LearnCMS from "./LearnCMS";

function LearnMain() {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold">Learn</h1>

        <button
          onClick={() => {
            setAddOpen((p) => !p);
          }}
          className="px-3 py-1.5 text-sm bg-black text-white rounded-md hover:bg-black/80 transition"
        >
          {addOpen ? "close" : " + Add card"}
        </button>
      </div>

      {/* Content */}
      {addOpen ? <LearnCMS /> : <LearnView />}
    </div>
  );
}

export default LearnMain;
