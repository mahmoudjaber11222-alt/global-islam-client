import { useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import Loader from "../common/Loader";
import useStaticText from "../../hooks/useStaticText";

function OtherQuestions() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState([]);
  const { translatedText } = useStaticText();
  const [term, setTerm] = useState("");
  const filteredData = cards?.filter(
    (item) =>
      item?.title?.toLowerCase()?.includes(term?.toLowerCase()) ||
      item?.brief?.toLowerCase()?.includes(term?.toLowerCase()) ||
      !term
  );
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

  return (
    <div className=" w-full px-2 md:px-4 lg:px-6 max-w-9xl grid grid-cols-1 sm:grid-cols-2 gap-4 place-items-center">
      <>
        <input
          placeholder={`${translatedText?.contentNormal?.searchSection?.button}...`}
          className="
          font-en
    w-[80%]
    mb-8
  col-span-2
  
    h-14
    px-5
    rounded-2xl
    border border-white/20
    bg-gray-50/10
    text-white
    placeholder:text-white
  
    text-base
    outline-none
    transition-colors
    duration-200
    focus:border-white/20
    
    
  "
          onChange={(e) => setTerm(e.target.value)}
          value={term}
        />
        {filteredData?.map((question) => (
          <QuestionCard key={question?.id} question={question} />
        ))}
      </>
    </div>
  );
}

export default OtherQuestions;
