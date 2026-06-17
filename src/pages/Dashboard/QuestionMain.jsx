import { useState } from "react";
import LearnView from "./LearnView";
import LearnCMS from "./LearnCMS";
import QuastionView from "./QuastionView";
import QuastionCreate from "./QuastionCreate";

function QuastionMain() {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold">Compare religions questions</h1>

        <button
          onClick={() => {
            setAddOpen((p) => !p);
          }}
          className="px-3 py-1.5 text-sm bg-black text-white rounded-md hover:bg-black/80 transition"
        >
          {addOpen ? "close" : " + Add question"}
        </button>
      </div>

      {/* Content */}
      {addOpen ? <QuastionCreate /> : <QuastionView />}
    </div>
  );
}

export default QuastionMain;
