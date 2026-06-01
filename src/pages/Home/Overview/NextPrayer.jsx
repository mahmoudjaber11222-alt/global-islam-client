import Countdown from "../../../components/prayeres/Countdown";

function NextPrayer({
  translatedNextName = "Next Prayer At",
  nextPrayrTime = "00:00",
  nextPrayerName = "Asr"
}) {
  return (
    <div className="w-full rounded-2xl bg-white/5 backdrop-blur-md shadow-lg  h-full py-4">
      {/* Right: Countdown */}

      <div className="flex flex-col justify-center items-center gap-6">
        <div className="rounded-xl bg-white/5 ">
          <Countdown seconds={500} theme="green" name={nextPrayerName} />
        </div>

        {/* Left: Next prayer info */}
        <div className="text-black flex flex-1 flex-col items-center justify-center gap-3 ">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            {translatedNextName}
          </p>

          <h3 className="text-4xl text-center font-semibold tracking-tight text-black">
            {nextPrayrTime}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default NextPrayer;
