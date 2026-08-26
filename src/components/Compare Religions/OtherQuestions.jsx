import { useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import Loader from "../common/Loader";
import useStaticText from "../../hooks/useStaticText";

function OtherQuestions() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [term, setTerm] = useState("");

  const { translatedText } = useStaticText();

  const filteredData = cards?.filter(
    (item) =>
      item?.title?.toLowerCase()?.includes(term.toLowerCase()) ||
      item?.brief?.toLowerCase()?.includes(term.toLowerCase()) ||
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
        console.error("Failed to fetch questions:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCards();
  }, []);

  if (loading) return <Loader />;

  return (
    <section
      className="
        relative
        w-full
        max-w-9xl
        mx-auto
        px-3
        sm:px-5
        lg:px-8
        py-8
      "
    >
      {/* Ambient background */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          -z-10
          h-64
          w-64
          -translate-x-1/2
          rounded-full
          bg-[var(--color-accent)]
          opacity-[0.035]
          blur-[100px]
        "
      />

      {/* Search */}
      <div className="relative mx-auto mb-10 w-full max-w-2xl">
        <div
          className="
            group
            relative
            overflow-hidden
            rounded-2xl
            border
            bg-[var(--color-surface)]
            transition-all
            duration-300
            focus-within:border-[var(--color-accent)]
            focus-within:shadow-[0_0_30px_var(--color-accentMuted)]
          "
          style={{
            borderColor: "var(--color-border)"
          }}
        >
          {/* Gold hover/focus glow */}
          <div
            className="
              pointer-events-none
              absolute
              -right-12
              -top-12
              h-32
              w-32
              rounded-full
              bg-[var(--color-accent)]
              opacity-0
              blur-3xl
              transition-opacity
              duration-500
              group-focus-within:opacity-10
            "
          />

          {/* Search icon */}
          <div
            className="
              pointer-events-none
              absolute
              left-5
              top-1/2
              z-10
              -translate-y-1/2
              text-[var(--color-tertiary)]
              transition-colors
              duration-300
              group-focus-within:text-[var(--color-accent)]
            "
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </div>

          <input
            type="search"
            placeholder={`${translatedText?.contentNormal?.searchSection?.button}...`}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="
              relative
              z-10
              h-14
              w-full
              bg-transparent
              pl-14
              pr-12

              font-en
              text-base

              text-[var(--color-primary)]
              placeholder:text-[var(--color-quaternary)]

              outline-none

              transition-colors
              duration-200
            "
          />

          {/* Clear */}
          {term && (
            <button
              type="button"
              onClick={() => setTerm("")}
              className="
                absolute
                right-4
                top-1/2
                z-20
                flex
                h-7
                w-7
                -translate-y-1/2
                items-center
                justify-center
                rounded-full

                text-[var(--color-quaternary)]

                transition-all
                duration-200

                hover:bg-[var(--color-surface2)]
                hover:text-[var(--color-accent)]
              "
              aria-label="Clear search"
            >
              ×
            </button>
          )}

          {/* Bottom focus line */}
          <span
            className="
              absolute
              bottom-0
              left-1/2
              h-[2px]
              w-0
              -translate-x-1/2
              rounded-full
              bg-[var(--color-accent)]
              transition-all
              duration-300
              group-focus-within:w-full
            "
          />
        </div>

        {/* Result count */}
        {term && (
          <p
            className="
              mt-3
              px-2
              text-sm
              text-[var(--color-tertiary)]
            "
          >
            {filteredData.length}{" "}
            {filteredData.length === 1 ? "result" : "results"}
          </p>
        )}
      </div>

      {/* Questions */}
      {filteredData?.length > 0 ? (
        <div
          className="
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {filteredData.map((question) => (
            <QuestionCard key={question?.id} question={question} />
          ))}
        </div>
      ) : (
        <div
          className="
            flex
            min-h-[280px]
            flex-col
            items-center
            justify-center
            rounded-2xl
            border
            border-[var(--color-border)]
            bg-[var(--color-surface)]
            px-6
            text-center
          "
        >
          <div
            className="
              mb-4
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              border
              border-[var(--color-border3)]
              bg-[var(--color-surface3)]
              text-[var(--color-accent)]
            "
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </div>

          <h3
            className="
              mb-2
              text-lg
              font-semibold
              text-[var(--color-primary)]
            "
          >
            No questions found
          </h3>

          <p
            className="
              max-w-md
              text-sm
              leading-relaxed
              text-[var(--color-tertiary)]
            "
          >
            Try searching with a different keyword or clear your current search.
          </p>

          <button
            type="button"
            onClick={() => setTerm("")}
            className="
              mt-5
              rounded-xl
              border
              border-[var(--color-border3)]
              bg-[var(--color-surface3)]
              px-4
              py-2
              text-sm
              font-medium
              text-[var(--color-accent)]
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:bg-[var(--color-accentMuted)]
            "
          >
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}

export default OtherQuestions;
