import Retry from "../../components/common/Retry";
import { useParams } from "react-router";
import Title from "../../components/Article/Title";
import ContentContainer from "../../components/Article/ContentContainer";
import Subtitle from "../../components/Article/Subtitle";
import Paragraph from "../../components/Article/Paragraph";
import UnorderedList from "../../components/Article/UnorderedList";
import StyledBackground from "../../components/StyledBackground";
import BgImage from "../../components/Article/BgImage";
import ResourcesBox from "../../components/Article/ResourcesBox";
import ResourcesItem from "../../components/Article/ResourcesItem";
import useArticle from "../../hooks/useArticle";
import Loader from "../../components/common/Loader";
import useLanguage from "../../hooks/useLanguage";
import { useEffect } from "react";
import { useTheme } from "../../context/ThemeProvider";
function Article() {
  const { selectedLanguage } = useLanguage();
  const { id } = useParams();
  const [_, loading, img, article, resources, failed, retry] = useArticle(
    selectedLanguage,
    id,
    "articles_translations"
  );
  const dir = selectedLanguage === "ar" ? "rtl" : "ltr";
  const { colors } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading) return <Loader />;
  if (failed) return <Retry onClick={retry} />;
  if (!article) return <p role="status" className="p-8 text-center">
    {selectedLanguage === "ar" ? "المقال غير متوفر." : "Article unavailable."}
  </p>;

  return (
    <div
      dir={dir}
      className="py-6 mx-auto max-w-5xl w-full h-full relative"
      style={{ backgroundColor: colors.background }}
    >
      <BgImage src={img} />
      <div className="mt-6">
        <Title title={article?.title} />
      </div>
      <ContentContainer>
        {article?.content?.map((item, i) => {
          const isSubtitle = item.p?.split && item.p.split("###").length > 1;
          const sanitizedSubtitle = isSubtitle ? item.p.split("###")[1] : "";
          return item?.p?.ul ? (
            <UnorderedList key={i} dir={dir} items={item?.p.ul} />
          ) : isSubtitle ? (
            <Subtitle key={i} dir={dir}>
              {sanitizedSubtitle}
            </Subtitle>
          ) : (
            <Paragraph dir={dir} key={i}>
              {item.p}
            </Paragraph>
          );
        })}
      </ContentContainer>

      <ResourcesBox title="">
        {resources?.map((res) => {
          return <ResourcesItem url={res} key={res} dir={dir} />;
        })}
      </ResourcesBox>
    </div>
  );
}

export default Article;
