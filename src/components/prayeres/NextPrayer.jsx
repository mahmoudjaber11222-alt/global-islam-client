import useStaticText from "../../hooks/useStaticText";
import Countdown from "./Countdown";

function NextPrayer({
  staticSeconds,
  nextPrayer = { key: "Fajr", value: "00:84" },
  leftSeconds = 10,
  translatedNextPrayerLabel = "Next Prayer At",
}) {
  const { translatedText } = useStaticText();
  const normlizedName = nextPrayer?.name
    ? nextPrayer.name[0].toUpperCase() + nextPrayer.name.substring(1)
    : "Fajr";
  const translatedPrayerName = translatedText?.prayers?.times[normlizedName];
  return (
    <div className="w-full rounded-2xl bg-white/5 backdrop-blur-md shadow-lg  h-full py-4">
      {/* Right: Countdown */}

      <div className="flex flex-col justify-center items-center gap-6">
        <div className="rounded-xl bg-white/5 ">
          <Countdown
            staticSeconds={staticSeconds}
            leftSeconds={leftSeconds}
            theme="green"
            label={translatedPrayerName}
          />
        </div>

        {/* Left: Next prayer info */}
        <div className="text-black flex flex-1 flex-col items-center justify-center gap-3 ">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            {translatedNextPrayerLabel}
          </p>

          <h3 className="text-4xl text-center font-semibold tracking-tight text-black">
            {nextPrayer.value}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default NextPrayer;
