import useApiList from "../../hooks/useApiList";
import Retry from "../../components/common/Retry";

import LearnCard from "../../components/Learn/LearnCard";
import useLnaguage from "../../hooks/useLanguage";

// import { useTheme } from "../../constants/theme"; // adjust path as needed
import { useTheme } from "../../context/ThemeProvider";
const IMAGE_PLACEHOLDER =
  "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=60";

function LearnCustom({ type, term }) {
  const { rows: cards, error, loading, retry } = useApiList("/learn");
  const filteredCards = cards?.filter(
    (item) =>
      (item?.title?.toLowerCase()?.includes(term?.toLowerCase()) ||
        item?.content?.toLowerCase()?.includes(term?.toLowerCase()) ||
        !term) &&
      item?.type?.toLowerCase() === type?.toLowerCase() && /^https:\/\//i.test(item.link)
  );

  const { selectedLanguage } = useLnaguage();
  const { colors } = useTheme();

  if (error) return <Retry message={error} onClick={retry} />;
  if (loading || !filteredCards.length) return null;

  return (
    <div
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: colors.background }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 py-6">
        {filteredCards.map((item, i) => (
          <LearnCard
            needTr={true}
            key={item.id ?? i}
            placeholder={IMAGE_PLACEHOLDER}
            card={item}
            selectedLanguage={selectedLanguage}
          />
        ))}
      </div>
    </div>
  );
}

export default LearnCustom;
