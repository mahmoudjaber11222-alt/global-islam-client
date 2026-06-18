import { useState } from "react";
import CreateCard from "./CreateCard";
import useUser from "../../hooks/useUser";
import Toast from "../../components/common/Toast";

function LearnCMS() {
  const [content, setContent] = useState("");
  const [link, setLink] = useState("");
  const [imgLink, setImgLink] = useState("");
  const [header, setHeader] = useState("");
  const [type, setType] = useState("quran");
  const { user } = useUser() || "";
  const token = user?.token;
  const [loading, setLoading] = useState(false);

  const [showToast, setShowToast] = useState(false);
  const [msg, setMsg] = useState({
    type: "success",
    title: "Success",
    detail: ""
  });

  const submitObject = {
    title: header,
    content,
    link,
    type,
    img_url: imgLink
      ? `https://i.ytimg.com/vi/${imgLink}/maxresdefault.jpg`
      : ""
  };
  console.log(submitObject);

  async function onSubmit() {
    try {
      setShowToast(false);
      setLoading(true);
      const response = await fetch(
        "https://global-islam5-islam-g-5.hf.space/learn",
        {
          method: "POST",
          body: JSON.stringify(submitObject),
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
          result?.detail || "Something went wrong, please try again later";
        throw err;
      }
      setMsg({
        title: "Success",
        detail: "Your card has been created successfully.",
        type: "success"
      });
    } catch (err) {
      console.log(err);
      setMsg({
        detail: err?.message || "Something went wrong, please try again later",
        type: "error",
        title: "Error"
      });
    } finally {
      setShowToast(true);
      setLoading(false);
    }
  }
  return (
    <div className="LearnCMS">
      {showToast && (
        <div className="w-full sm:px-8 px-2 lg:w-[65%] mx-auto mt-10">
          <Toast
            key={msg.detail}
            msg={msg.detail}
            title={msg.title}
            theme={msg.type}
          />
        </div>
      )}
      <div className="w-full sm:px-8 px-2 lg:w-[65%] mx-auto">
        <CreateCard
          imgLink={imgLink}
          setImgLink={setImgLink}
          loading={loading}
          onSubmit={onSubmit}
          content={content}
          link={link}
          setLink={setLink}
          title={header}
          setContent={setContent}
          setTitle={setHeader}
          type={type}
          setType={setType}
        />
      </div>
    </div>
  );
}

export default LearnCMS;
