import SectionTitle from "./common/SectionTitle";
import Loader from "./common/Loader";
import Toast from "./common/Toast";
import Button from "./common/Button";
import useStaticText from "../hooks/useStaticText";
import useQibla from "../hooks/useQibla";
import Compass from "./prayeres/Compass";
import { useTheme } from "../context/ThemeProvider";

export default function Qibla({ cardStyles }) {
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();
  const { rotation, liveUserCoords, loading, error, enableCompassHandler } =
    useQibla();

  return (
    <div
      className={`xl:col-span-4 p-5 md:p-6 h-fit flex flex-col justify-between ${cardStyles}`}
    >
      <div>
        <SectionTitle
          custom={{ title: "text-3xl" }}
          subtitle={translatedText?.home?.qibla.subtitle}
          title={translatedText?.home?.qibla.title}
          align="center"
        />

        {/* COMPASS */}
        <div className="mt-6 flex justify-center">
          <Compass
            rotation={rotation}
            size={64}
            className="transition-transform duration-200 ease-out"
            style={{
              transform: `rotate(${rotation}deg)`,
            }}
          />
        </div>

        {/* LOADING */}
        {loading && (
          <div className="mt-4">
            <Loader label={translatedText?.home?.qibla.locationLoading} />
          </div>
        )}

        {/* WARNING */}
        <div className="max-w-md mx-auto mt-5">
          <Toast theme="warning" msg={translatedText?.home?.qibla.warning} />
        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-4">
            <Toast
              theme="error"
              title={translatedText?.home?.qibla.errorTitle}
              msg={error}
            />
          </div>
        )}

        {/* LOCATION STATUS */}
        {liveUserCoords && (
          <div
            className="mt-3 text-center text-sm"
            style={{ color: colors.successText }}
          >
            Location acquired ✓
          </div>
        )}
      </div>

      {/* ACTION BUTTON */}
      <div className="mt-8 space-y-3">
        <Button
          theme="success"
          size="lg"
          fullWidth
          onClick={enableCompassHandler}
          disabled={loading}
        >
          {liveUserCoords
            ? translatedText?.home?.qibla.refreshLocation
            : translatedText?.home?.qibla.enableLocation}
        </Button>
      </div>
    </div>
  );
}
