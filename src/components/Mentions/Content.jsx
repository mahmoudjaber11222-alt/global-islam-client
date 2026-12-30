import Retry from "../common/Retry";
import { useParams } from "react-router";
import ItemsContainer from "./ItemsContainer";
import useLanguage from "../../hooks/useLanguage";
import { useMemo } from "react";
import MentionItem from "./MentionItem";
import Loader from "../common/Loader";
import useMention from "../../hooks/useMention";

function Content() {
  const { id } = useParams();
  const { selectedLanguage } = useLanguage();

  const [data, loading, failed, retry] = useMention(
    selectedLanguage,
    "mention",
    "mentions_translations"
  );

  const mentions = useMemo(() => {
    return data?.find((item) => item.category_id === Number(id))?.data;
  }, [data, id]);

  return (
    <div className="w-full h-full">
      {failed ? <Retry onClick={retry} /> : loading ? (
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="relative">
            <div className="absolute inset-0 blur-2xl bg-cyan-500/30 animate-pulse rounded-full" />
            <Loader />
          </div>
        </div>
      ) : (
        <div className="animate-fadeIn">
          <ItemsContainer>
            {mentions?.map((item) => (
              <MentionItem
                count={item?.count}
                title={
                  item?.title ||
                  item?.content ||
                  item[`content_${selectedLanguage}`]
                }
                key={
                  (item?.title ||
                    item?.content ||
                    item[`content_${selectedLanguage}`]) + id
                }
              />
            ))}
          </ItemsContainer>
        </div>
      )}
    </div>
  );
}

export default Content;
