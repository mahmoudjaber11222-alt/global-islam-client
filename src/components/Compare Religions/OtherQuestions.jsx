import { useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import Loader from "../common/Loader";

function OtherQuestions() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState([]);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await fetch(
          "https://global-islam5-islam-g-5.hf.space/compare/question"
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

  if (loading) return <Loader />;

  if (!cards?.length) {
    return (
      <div className="flex items-center justify-center w-full py-12">
        <div className="text-center text-gray-500">
          <p className="text-lg font-medium">No questions added yet</p>
          <p className="text-sm mt-1">Start by creating your first question</p>
        </div>
      </div>
    );
  }
  return (
    <div className=" w-full px-2 md:px-4 lg:px-6 max-w-9xl grid grid-cols-1 sm:grid-cols-2 gap-4">
      {cards?.map((question) => (
        <QuestionCard key={question?.id} question={question} />
      ))}
    </div>
  );
}

export default OtherQuestions;
