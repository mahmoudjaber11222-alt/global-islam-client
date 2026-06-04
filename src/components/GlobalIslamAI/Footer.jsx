import useStaticText from "../../hooks/useStaticText";

function Footer() {
  const isLight = true;
  const { translatedText } = useStaticText();

  return (
    <div className="w-full flex justify-center px-4 py-6 mt-10 mb-11">
      <div className="w-full text-center">
        <div
          className="
            text-slate-700
            border-slate-200
            bg-slate-50
            rounded-2xl
            px-5
            py-4
            border
            text-xs
            leading-relaxed
          "
        >
          <p>{translatedText?.ai?.footer?.disclaimer}</p>

          <div
            className="
              mt-3
              text-[11px]
              text-slate-500
            "
          >
            {translatedText?.ai?.footer?.note}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
