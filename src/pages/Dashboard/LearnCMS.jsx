import { api } from "../../service/api";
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
  const { user, handleLogout } = useUser();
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


  async function onSubmit() {
    if (loading) return;
    try {
      setShowToast(false);
      setLoading(true);
      if (link && !/^https:\/\//i.test(link)) throw new Error("Use an HTTPS lesson link.");
      await api("/learn", { method: "POST", token, body: submitObject });
      setMsg({
        title: "Success",
        detail: "Your card has been created successfully.",
        type: "success"
      });
    } catch (err) {
      if (err.status === 401) return handleLogout();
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
