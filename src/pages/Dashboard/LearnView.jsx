import { useEffect, useState, useCallback } from "react";
import { Trash2 } from "lucide-react";
import Toast from "../../components/common/Toast";
import useUser from "../../hooks/useUser";
import Loader from "../../components/common/Loader";

const IMAGE_PLACEHOLDER =
  "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=60";
export default function LearnView() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleted, setDeleted] = useState([]);
  const [msg, setMsg] = useState({ title: "", type: "", detail: "" });
  const [showToast, setShowToast] = useState(false);
  const { user } = useUser() || "";
  const [term, setTerm] = useState("");
  const filteredData = cards?.filter(
    (item) =>
      item?.title?.toLowerCase()?.includes(term?.toLowerCase()) ||
      item?.content?.toLowerCase()?.includes(term?.toLowerCase()) ||
      !term
  );
  const token = user?.token;
  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await fetch(
          "https://global-islam5-islam-g-5.hf.space/learn"
        );
        const data = await res.json();
        setCards(data);
      } catch (err) {
        console.error("Failed to fetch learn cards:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCards();
  }, []);

  const handleRemove = useCallback(
    async (id) => {
      // optimistic UI

      const ok = window.confirm("Are you sure you want to remove this card?");
      if (!ok) return;
      try {
        setShowToast(false);
        setLoading(true);
        const response = await fetch(
          `https://global-islam5-islam-g-5.hf.space/learn/${id}`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            }
          }
        );
        const result = await response.json();
        if (!response.ok) {
          const err = new Error();
          err.message =
            "Failed to delete item| " + result?.detail ||
            "Something went wrong, please try again later";
          throw err;
        }
        setDeleted((p) => [...p, id]);
        setCards((prev) =>
          prev.filter((card) => !deleted.includes(card.id) && card.id !== id)
        );
        setMsg({
          title: "Success",
          detail: "Your card has been deleted successfully.",
          type: "success"
        });
      } catch (err) {
        console.error("Failed to delete card:", err);
        setMsg({
          detail:
            err?.message || "Something went wrong, please try again later",
          type: "error",
          title: "Error"
        });
      } finally {
        setShowToast(true);
        setLoading(false);
      }
    },
    [deleted, token]
  );

  if (loading) {
    return (
      <div className="p-6 text-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="w-full sm:px-4 px-2 lg:w-[75%] mx-auto mt-10">
      {showToast && (
        <div className="my-6 ">
          <Toast
            key={msg.detail}
            msg={msg.detail}
            title={msg.title}
            theme={msg.type}
          />
        </div>
      )}

      {cards?.length === 0 ? (
        <div className="col-span-full flex items-center justify-center py-16">
          <div className="rounded-md border border-dashed border-gray-300 bg-gray-50 px-8 py-10 text-center">
            <p className="text-sm font-medium text-gray-700">
              No cards to display
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Create your first card to get started.
            </p>
          </div>
        </div>
      ) : (
        <>
          <input
            placeholder={"Search title or subtitle"}
            className="
            my-8
    w-full
  
    h-14
    px-5
    rounded-2xl
    border border-slate-300
    bg-white
    text-slate-800
    placeholder:text-slate-400
    text-base
    outline-none
    transition-colors
    duration-200
    focus:border-slate-900
    focus:ring-2
    focus:ring-slate-200
  "
            onChange={(e) => setTerm(e.target.value)}
            value={term}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredData.map((card) => (
              <div
                key={card.id}
                className="border rounded-md overflow-hidden flex flex-col bg-white"
              >
                {/* Image */}
                <img
                  src={card?.img_url || IMAGE_PLACEHOLDER}
                  alt={card.title}
                  className="w-full h-36 object-cover"
                  loading="lazy"
                />

                {/* Content */}
                <div className="p-3 flex flex-col flex-1">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-medium text-base line-clamp-1">
                      {card.title}
                    </h3>

                    <span className="text-[10px] px-2 py-0.5 bg-gray-100 rounded">
                      {card.type}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mt-2 flex-1 line-clamp-3">
                    {card.content}
                  </p>

                  <a
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 text-sm mt-3 hover:underline"
                  >
                    Open →
                  </a>

                  {/* Remove Icon */}
                  <button
                    onClick={() => handleRemove(card.id)}
                    className="self-end mt-2 text-gray-500 hover:text-red-500 transition"
                    aria-label="Remove card"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
