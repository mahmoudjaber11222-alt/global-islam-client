import { useEffect, useMemo, useState } from "react";

import {
  BookOpen,
  CalendarDays,
  Globe,
  BadgeCheck,
  User2,
  ScrollText,
  Sparkles,
  Hash,
} from "lucide-react";
import { MdSource } from "react-icons/md";
import { MdOutlineTopic } from "react-icons/md";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";
import { RefreshCw } from "lucide-react";

const categoriesMap = new Map([
  ["1", "The Noble Qur'an and Qur'anic Sciences"],
  ["2", "The Hadith and Hadith Sciences"],
  ["3", "The Creed"],
  ["4", "Jurisprudence and Juristic Principles"],
  ["5", "Virtues and Manners"],
  ["6", "Da‘wah and Hisbah"],
  ["7", "Seerah and History"],
  ["8", "Revelation and Collection of the Qur'an"],
  ["9", "Modes of Qur'anic Recitation and Tajweed"],
  ["10", "Qur'anic Exegesis"],
  ["11", "General Qur'anic Topics"],
  ["12", "Excellence of the Qur'an"],
  ["14", "Occasions of Revelation"],
  ["16", "Abrogating and Abrogated Verses"],
  ["17", "Collecting the Qur'an"],
  ["18", "Seven Modes of the Qur'anic Revelation"],
  ["20", "Science of Tajweed"],
  ["29", "Rulings of the Qur'an and Codices"],
  ["31", "Manners of Reading and Memorizing the Qur'an"],
  ["32", "Refuting Allegations against the Qur'an"],
  ["38", "Inference from the Qur'an"],
  ["39", "Merit of Taking Care of the Qur'an"],
  ["40", "Virtues of Surahs and Verses"],
  ["44", "General Sunnah Topics"],
  ["56", "Significance and Status of the Sunnah"],
  ["57", "Writing the Sunnah"],
  ["59", "Belief in Allah the Mighty and Majestic"],
  ["60", "Belief in the Angels"],
  ["61", "Belief in the Revealed Books"],
  ["62", "Belief in the Messengers"],
  ["63", "Belief in the Last Day"],
  ["64", "Belief in the Divine Decree and Fate"],
  ["65", "Names and Rulings"],
  ["66", "The Companions"],
  ["67", "The Prophet's Family"],
  ["68", "Allegiance and Dissociation"],
  ["71", "Sects and Schools"],
  ["72", "Oneness of Allah's Lordship"],
  ["73", "Oneness of Allah's Worship"],
  ["74", "Oneness of Allah's Names and Attributes"],
  ["75", "The Angels"],
  ["76", "The Jinn"],
  ["78", "The Qur'an"],
  ["79", "Prophethood"],
  ["80", "Pre-Islamic Prophets and Messengers, peace be upon them"],
  ["81", "Our Prophet Muhammad, may Allah's peace and blessings be upon him"],
  ["82", "Miracles of the Pious Allies of Allah"],
  ["83", "The Barzakh Life (After death Period)"],
  ["84", "Portents of the Hour"],
  ["85", "The Hereafter Life"],
  ["86", "Levels of Divine Decree and Fate"],
  ["87", "Issues of Divine Decree and Fate"],
  ["88", "Islam"],
  ["89", "Nullifiers of Islam"],
  ["90", "Issues of Pre-Islamic Era"],
  ["92", "Increase and Decrease of Faith"],
  ["93", "Exceptions in Faith"],
  ["94", "Branches of Faith"],
  ["96", "Disbelief"],
  ["97", "Polytheism"],
  ["98", "Hypocrisy"],
  ["99", "Immorality"],
  ["100", "Religious Innovation"],
  ["101", "Merit of the Companions"],
  ["102", "Belief in the the Companions"],
  ["103", "Degrees of the Companions"],
  ["105", "Merit of the Prophet's Family"],
  ["106", "Merit of the Mothers of the Believers"],
  ["107", "Belief in the Prophet's Family"],
  ["108", "Rights of the Prophet's Family"],
  ["109", "Rulings of Allegiance and Dissociation"],
  ["110", "Forbidden Emulation"],
  ["111", "Emigration and its Rulings"],
  ["112", "Desertion and its Conditions"],
  ["119", "Old Sects and Schools"],
  ["121", "Jurisprudence of Acts of Worship"],
  ["122", "Jurisprudence of Transactions"],
  ["123", "Religious Obligations"],
  ["124", "Family Jurisprudence"],
  ["125", "Spiritual and Physical Therapy"],
  ["126", "Foods and Drinks"],
  ["127", "Crimes"],
  ["128", "Prescribed Punishments"],
  ["129", "Judiciary"],
  ["132", "Principles of Islamic Jurisprudence"],
  ["133", "Purification"],
  ["134", "Prayer"],
  ["135", "Funerals"],
  ["136", "Zakah"],
  ["137", "Fasting"],
  ["138", "Hajj and ‘Umrah"],
  ["139", "Jihad"],
  ["140", "Sales"],
  ["141", "Conditions of Sale"],
  ["142", "Sale-Related Stipulations"],
  ["143", "Selling Assets and Fruits"],
  ["144", "Advance Payment"],
  ["145", "Usury"],
  ["146", "Loan"],
  ["147", "Mortgage"],
  ["148", "Collateral and Surety"],
  ["150", "Conciliation and Neighborhood Rulings"],
  ["151", "Interdiction"],
  ["153", "Partnership"],
  ["154", "Sharecropping"],
  ["156", "Racing and Gambling"],
  ["158", "Usurpation"],
  ["159", "Preemption"],
  ["163", "Found Item and Foundling"],
  ["164", "Endowment"],
  ["165", "Gift"],
  ["166", "Bequest"],
  ["167", "Manumission"],
  ["169", "Oaths and Vows"],
  ["173", "Conditions of Inheritance"],
  ["174", "Impediments of Inheritance"],
  ["175", "Sharers"],
  ["176", "Agnates"],
  ["182", "Inheritance Shares of Blood Relatives"],
  ["183", "Inheritance Shares of Embryos"],
  ["191", "Marriage"],
  ["192", "Divorce"],
  ["193", "Remarriage with One's Divorcee"],
  ["194", "Wife-Initiated Divorce"],
  ["195", "Oath to Abstain from Intercourse with One's Wife"],
  ["196", "Zihaar (Likening one's wife to an unmarrriagble woman)"],
  ["197", "Oath of Condemnation"],
  ["198", "Waiting Period"],
  ["199", "Breastfeeding"],
  ["200", "Custody"],
  ["201", "Expenses"],
  ["202", "Clothing and Adornment"],
  ["204", "Muslim Society"],
  ["205", "Rulings of Women"],
  ["206", "Rulings of Newborns"],
  ["207", "Prophetic Medicine"],
  ["208", "Rulings of Medication"],
  ["211", "Ruqyah (Healing and Protective Supplications)"],
  ["212", "Rulings of Foods and Drinks"],
  ["213", "Lawful and Unlawful Animals and Birds"],
  ["215", "Slaughtering"],
  ["216", "Hunting"],
  ["218", "Forbidden Drinks"],
  ["219", "Retribution"],
  ["220", "Blood Money"],
  ["221", "Rulings of Prescribed Punishments"],
  ["223", "Conditions of implementing Prescribed Punishments"],
  ["224", "Prescribed Punishment for Adultery"],
  ["225", "Prescribed Punishment for Calumny"],
  ["226", "Prescribed Punishment for Drinking Alcohol"],
  ["227", "Prescribed Punishment for Theft"],
  ["228", "Prescribed Punishment for Highway Robbery"],
  ["229", "Prescribed Punishment for Rebles (Transgressors)"],
  ["230", "Prescribed Punishment for Apostasy"],
  ["231", "Rulings of Discretionary Punishments"],
  ["232", "Judiciary: Its Ruling, Merit, and Significance"],
  ["233", "Manners of Judges"],
  ["234", "Method of Judgment"],
  ["235", "Claims and Proofs"],
  ["236", "Testimonies"],
  ["249", "Shariah Ruling"],
  ["250", "Juristic and Usooli (Juristic Priciples) Rules"],
  ["253", "The Book (the Qur'an)"],
  ["258", "Abrogation"],
  ["259", "Significations and Inference"],
  ["260", "Personal Reasoning and Imitation"],
  ["261", "Divergence and Preponderance"],
  ["262", "Shariah Objectives"],
  ["265", "Virtues"],
  ["266", "Jurisprudence of Ethics"],
  ["267", "Shariah-approved Manners"],
  ["268", "Jurisprudence of Supplications and Remembrance of Allah"],
  ["269", "Heart-Softeners and Sermons"],
  ["270", "Excellence of Knowledge"],
  ["271", "Excellence of Monotheism"],
  ["272", "Merits of the Noble Qur'an"],
  ["273", "Merits of Being Dutiful to One's Parents"],
  ["274", "Merits of Maintaining Kinship Ties"],
  ["275", "Merits of Prophet's Family"],
  ["276", "Merits of the Companions"],
  ["277", "Merits of Good Deeds"],
  ["278", "Merits of Remembering Allah"],
  ["279", "Merits of Supplication"],
  ["280", "Merits of Heart Acts"],
  ["281", "Merits of Organs' Acts"],
  ["282", "Praiseworthy Morals"],
  ["283", "Blameworthy Morals"],
  ["284", "Manners of Scholars and Learners"],
  ["285", "Manners of Reciting the Noble Qur'an"],
  ["286", "Manners of Greeting and Seeking Permission"],
  ["287", "Manners of Speaking and Keeping Silent"],
  ["288", "Manners of Divergence"],
  ["289", "Manners of Debate"],
  ["290", "Manners of Eating and Drinking"],
  ["291", "Manners of the Road and the Market"],
  ["292", "Manners and Rulings of Travel"],
  ["293", "Manners of Sleeping and Waking Up"],
  ["294", "Manners of Visions"],
  ["295", "Manners of Visiting and Seeking Permission"],
  ["296", "Manners of Sneezing and Yawning"],
  ["297", "Manners of Visiting the Sick"],
  ["298", "Manners of Dressing"],
  ["299", "Prophetic Guidance on Remembering Allah"],
  ["300", "Benefits of Remembering Allah"],
  ["301", "Morning and Evening Dhikr"],
  ["302", "Timeless Dhikr"],
  ["303", "Dhikr on Entering and Leaving the House"],
  ["305", "Dhikr on Entering and Leaving the Bathroom"],
  ["306", "Dhikr on Entering and Leaving the Mosque"],
  ["307", "Hard Times Dhikr"],
  ["308", "Dhikr on Special Occasions"],
  ["309", "Rulings of Supplication"],
  ["310", "Types of Supplication"],
  ["311", "Manners of Supplication"],
  ["312", "Causes for Answering or not Answering Supplications"],
  ["313", "Reported Supplications"],
  ["314", "Acts of Heart"],
  ["315", "Heart Diseases"],
  ["316", "Asceticism and Piety"],
  ["317", "States of the Righteous Believers"],
  ["318", "Condemning Sins"],
  ["319", "Condemning Love of the World"],
  ["320", "Condemning Whims and Desires"],
  ["321", "Repentance"],
  ["322", "Purification of Souls"],
  ["323", "Terrors of the Graves"],
  ["324", "Descriptions of Paradise and Hell"],
  ["325", "Calling to Allah (Da‘wah)"],
  ["326", "Enjoining Good and Forbidding Evil"],
  ["327", "Shariah-approved Politics"],
  ["328", "Islamic Culture"],
  ["329", "Ruling of Calling to Allah"],
  ["331", "Manners of Calling to Allah"],
  ["334", "Backgrounds and Duties of the Callers to Allah"],
  ["338", "Excellence and Merits of Islam"],
  ["339", "Universality of Islam"],
  ["340", "Human Rights in Islam"],
  ["341", "Animal Rights in Islam"],
  ["344", "Ruling of Enjoining Good and Forbidding Evil"],
  ["345", "Excellence of Enjoining Good and Forbidding Evil"],
  ["346", "Manners of Enjoining Good and Forbidding Evil"],
  ["348", "Requirements of Enjoining Good and Forbidding Evil"],
  ["349", "Rulings and Issues of Enjoining Good and Forbidding Evil"],
  ["350", "Ways of Electing the Supreme Muslim Imam (Ruler)"],
  ["351", "Requirements of the Supreme Imamate (Leadership)"],
  ["352", "Duties of the Imam"],
  ["353", "Imam's Rights over the Subjects"],
  ["354", "Rebelling against the Muslim Ruler"],
  ["355", "International Relations in Islam"],
  ["356", "Consultation System in Islam"],
  ["365", "Islamic Civilization"],
  ["367", "Prophet's Biography"],
  ["368", "History"],
  ["392", "Prophet's Wives and Family Issues"],
  ["393", "Prophet's Children"],
  ["397", "Prophet's Servants"],
  ["398", "Prophet's Life before Mission"],
  ["399", "Prophet's Mission"],
  ["400", "The Makkan Period"],
  ["401", "The Emigration (Hijrah)"],
  ["402", "The Madinan Period"],
  ["403", "Prophet's Battles and Expeditions"],
  ["404", "Prophet's Correspondences"],
  ["405", "Prophet's Death"],
  ["406", "Muhammadan Qualities"],
  ["407", "Stories and Conditions of Pre-Islamic Nations"],
  ["408", "History of Makkah, Madinah, and the Aqsa (Jerusalem)"],
  ["409", "Wars and Battles"],
  ["413", "Biographies (of Famous Figures)"],
  ["414", "Countries and Figures"],
  ["415", "Periodical Occasions"],
  ["431", "Rulings of Water"],
  ["432", "Remo"],
]);

/*
|--------------------------------------------------------------------------
| Supported Languages
|--------------------------------------------------------------------------
*/

const LANGUAGE_MAP = {
  ar: "ar",
  en: "en",
  fr: "fr",
  es: "es",
  de: "de",
  tr: "tr",
  id: "id",
  ru: "ru",
  zh: "zh",
  ur: "ur",
  fa: "fa",
  hi: "hi",
  bn: "bn",
  pt: "pt",
  ja: "ja",
  ko: "ko",
  ta: "ta",
  te: "te",
  ml: "ml",
  sw: "sw",
  vi: "vi",
};

/*
|--------------------------------------------------------------------------
| Valid Hadith IDs
|--------------------------------------------------------------------------
*/

const HADITH_IDS = [
  5907, 5913, 6208, 6274, 6275, 8402, 65099, 3410, 6258, 6276, 10112, 10113,
  10114, 10842, 10847, 10853, 10854, 64642, 65026, 65035, 65261, 65285, 65298,
  65300, 65303, 65312, 65331, 65787, 3377, 4217, 10558, 10574, 10575, 10836,
  10852, 10856, 58145, 5383, 6265, 65448, 66034,
];

/*
|--------------------------------------------------------------------------
| Normalize API Response
|--------------------------------------------------------------------------
*/

function normalizeHadith(data) {
  return {
    id: data?.id,
    title: data?.title || "",
    text: data?.hadeeth || data?.hadeeth_text || "",
    narrator: data?.attribution || data?.rawy || "Unknown",
    grade: data?.grade || data?.hukm || "Unknown",
    explanation: data?.explanation || "",
    benefits: Array.isArray(data?.hints) ? data.hints : [],
    categories: Array.isArray(data?.categories) ? data.categories : [],
    reference:
      data?.reference || data?.source || data?.book || data?.takhrij || "",
  };
}

/*
|--------------------------------------------------------------------------
| Format Date Properly
|--------------------------------------------------------------------------
*/

function formatDate(language = "en") {
  try {
    return new Intl.DateTimeFormat(language, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date());
  } catch {
    return new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
}

function HadithOfTheDay() {
  const { translatedText } = useStaticText();
  const [showMore, setShowMore] = useState(false);

  const { selectedLanguage } = useLanguage();

  const [hadith, setHadith] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  /*
  |--------------------------------------------------------------------------
  | Stable Daily Seed
  |--------------------------------------------------------------------------
  */

  const todaySeed = useMemo(() => {
    const today = new Date();

    return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  }, []);

  const generateSeed = () => {
    let hash = 0;

    for (let i = 0; i < todaySeed.length; i++) {
      hash = todaySeed.charCodeAt(i) + ((hash << 5) - hash);
    }

    return Math.abs(hash);
  };

  /*
  |--------------------------------------------------------------------------
  | Cache Helpers
  |--------------------------------------------------------------------------
  */

  const getCacheKey = (lang) => `hadith_of_the_day_${lang}_${todaySeed}`;

  const cleanupOldCache = () => {
    const prefix = "hadith_of_the_day_";
    const today = new Date().toISOString().split("T")[0];

    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key && key.startsWith(prefix)) {
        const keyDate = key.split("_").pop();
        const diffDays =
          (new Date(today) - new Date(keyDate)) / (1000 * 60 * 60 * 24);
        if (diffDays > 7) {
          localStorage.removeItem(key);
        }
      }
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Fetch Hadith
  |--------------------------------------------------------------------------
  */

  const fetchHadith = async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError("");

      const language = LANGUAGE_MAP[selectedLanguage] || "en";
      const cacheKey = getCacheKey(language);

      // Check cache first (unless force refresh)
      if (!forceRefresh) {
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached);
          setHadith(parsed);
          setLoading(false);
          return;
        }
      }

      const seed = generateSeed();
      const hadithId = HADITH_IDS[seed % HADITH_IDS.length];

      const response = await fetch(
        `https://hadeethenc.com/api/v1/hadeeths/one/?language=${language}&id=${hadithId}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch hadith");
      }

      const data = await response.json();

      if (!data?.hadeeth) {
        throw new Error("Invalid hadith response");
      }

      const normalized = normalizeHadith(data);

      // Save to cache
      localStorage.setItem(cacheKey, JSON.stringify(normalized));
      setHadith(normalized);
    } catch (err) {
      console.error(err);
      setError("Unable to load Hadith of the Day");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHadith();
  }, [selectedLanguage]);

  // Cleanup old cache entries on mount
  useEffect(() => {
    cleanupOldCache();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Loading
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return (
      <div className="w-full rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-5 w-48 rounded bg-neutral-200" />

          <div className="h-32 rounded-3xl bg-neutral-100" />

          <div className="h-5 w-32 rounded bg-neutral-200" />

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="h-24 rounded-2xl bg-neutral-100" />
            <div className="h-24 rounded-2xl bg-neutral-100" />
            <div className="h-24 rounded-2xl bg-neutral-100" />
            <div className="h-24 rounded-2xl bg-neutral-100" />
          </div>
        </div>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Error
  |--------------------------------------------------------------------------
  */

  if (error || !hadith) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
        {error}
      </div>
    );
  }

  const isArabic = selectedLanguage === "ar";
  const isRTL = isArabic;
  const dir = isRTL ? "rtl" : "ltr";
  const textAlign = isRTL ? "text-right" : "text-left";
  const flexAlign = isRTL ? "items-end" : "items-start";

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="
      relative flex h-full min-h-[650px] w-full flex-col
      overflow-hidden rounded-2xl border border-neutral-200
      bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md
    "
    >
      {/* Background Glow */}
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-100 blur-3xl opacity-70" />

      {/* ================= HEADER ================= */}
      <div className="relative z-10 mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
            <BookOpen size={12} />
            {translatedText?.hadith?.header?.hadithLabel}
          </div>

          <div className="flex items-center gap-1 text-[11px] text-neutral-500">
            <CalendarDays size={11} />
            {formatDate(selectedLanguage)}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Refresh Button */}
          <button
            onClick={() => fetchHadith(true)}
            disabled={loading}
            className="group inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white p-2 text-neutral-700 transition-all duration-200 hover:border-emerald-300 hover:text-emerald-700 active:scale-95 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={`transition-transform duration-500 ${
                loading ? "animate-spin" : "group-hover:rotate-180"
              }`}
            />
          </button>

          {/* Language */}
          <div className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-neutral-200 bg-white px-2 py-1 text-[11px] text-neutral-700">
            <Globe size={11} />
            {selectedLanguage.toUpperCase()}
          </div>
        </div>
      </div>

      {/* ================= TITLE ================= */}
      {hadith.title && (
        <div className="relative z-10 mb-3">
          <h2 className="font-sub line-clamp-2 text-sm sm:text-base font-semibold leading-6 text-neutral-900">
            {hadith.title}
          </h2>
        </div>
      )}

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Hadith Text */}
        <div className="relative z-10 mb-4 rounded-2xl bg-neutral-50 p-4">
          <div
            className={`
            overflow-y-auto pr-1
            ${showMore ? "max-h-[260px]" : "max-h-[170px]"}
          `}
          >
            <p
              className={`
              leading-7 text-neutral-800
              ${
                isArabic ? "font-sub text-right text-base" : "text-left text-sm"
              }
            `}
            >
              {hadith.text}
            </p>
          </div>
        </div>

        {/* Metadata */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Narrator */}
          <div className="rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-neutral-50 p-3">
            <div className="mb-2 flex items-center gap-1 text-[11px] font-medium text-neutral-500">
              <User2 size={12} />
            </div>

            <p className="line-clamp-2 text-xs font-semibold leading-5 text-neutral-900">
              {hadith.narrator}
            </p>
          </div>

          {/* Grade */}
          <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-3">
            <div className="mb-2 flex items-center gap-1 text-[11px] font-medium text-emerald-700">
              <BadgeCheck size={12} />
              {translatedText?.hadith?.sections?.authentication}
            </div>

            <div className="inline-flex rounded-full bg-emerald-100 px-2 py-1 text-[11px] font-bold text-emerald-700">
              {hadith.grade}
            </div>
          </div>
        </div>

        {/* ================= EXPANDABLE AREA ================= */}
        <div
          className={`
          relative z-10 overflow-hidden transition-all duration-500
          ${showMore ? "mt-4 max-h-[700px] opacity-100" : "max-h-0 opacity-0"}
        `}
        >
          <div className="space-y-4 overflow-y-auto pr-1 max-h-[500px]">
            {/* Explanation */}
            {hadith.explanation && (
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-emerald-700">
                  <ScrollText size={14} />
                </div>

                <p className="text-xs leading-6 text-emerald-900">
                  {hadith.explanation}
                </p>
              </div>
            )}

            {/* Benefits */}
            {hadith.benefits?.length > 0 && (
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-amber-700">
                  <Sparkles size={14} />
                </div>

                <ul className="space-y-2">
                  {hadith.benefits.map((benefit, index) => (
                    <li
                      key={index}
                      className="flex gap-2 text-xs leading-6 text-amber-900"
                    >
                      <span>•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Reference */}
            <div className="rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-neutral-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-neutral-500">
                <BookOpen size={13} />
                {translatedText?.explore?.content?.card?.reference}
              </div>

              <div className="space-y-3">
                {/* Hadith ID */}
                <div className="flex items-start gap-2 rounded-xl bg-neutral-100 p-3">
                  <div className="rounded-lg bg-white p-1.5 shadow-sm">
                    <Hash size={11} className="text-neutral-600" />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-neutral-500">
                      {translatedText?.explore?.content?.card?.reference}
                    </p>

                    <p className="text-xs font-semibold text-neutral-900">
                      #{hadith.id}
                    </p>
                  </div>
                </div>

                {/* Categories */}
                {hadith.categories?.length > 0 && (
                  <div className="rounded-xl border border-neutral-200 bg-white p-3">
                    <p className="mb-2 text-[10px] uppercase tracking-wide text-neutral-500">
                      <MdOutlineTopic />
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {hadith.categories.map((category, index) => (
                        <span
                          key={index}
                          className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-semibold text-emerald-700"
                        >
                          {categoriesMap.get(category?.title) ||
                            category?.title ||
                            categoriesMap.get(category?.name) ||
                            category?.name ||
                            categoriesMap.get(category) ||
                            category}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Source */}
                {hadith.reference && (
                  <div className="rounded-xl border border-neutral-200 bg-white p-3">
                    <p className="mb-1 text-[10px] uppercase tracking-wide text-neutral-500">
                      <MdSource />
                    </p>

                    <p className="text-xs leading-5 text-neutral-800">
                      {hadith.reference}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BUTTON ================= */}
      <div className="relative z-10 mt-4 pt-2">
        <button
          onClick={() => setShowMore((prev) => !prev)}
          className="
          w-full rounded-2xl border border-neutral-200 bg-white
          px-4 py-2 text-xs font-semibold text-neutral-700
          transition-all hover:border-emerald-300 hover:text-emerald-700
        "
        >
          {showMore
            ? translatedText?.contentNormal?.hadithCard?.showLess
            : translatedText?.contentNormal?.hadithCard?.showMore}
        </button>
      </div>
    </section>
  );
}

export default HadithOfTheDay;
