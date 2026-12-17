import {
  IoCheckmarkCircleOutline,
  IoGlobeOutline,
} from "react-icons/io5";
import { useLanguage } from "../../../i18n/LanguageContext";
import ProgramTimeline from "../../../components/ProgramTimeline";
import agriImg from "../../../iau-images/3.png";
import businessImg from "../../../iau-images/4.png";
import image5 from "../../../iau-images/5.png";
import image6 from "../../../iau-images/6.png";
import { UNDERGRADUATE_PROGRAMS, withTrackQuery } from "../undergraduateTracks";

const TRACK_ID = "english";

const PROGRAM_IMAGES = {
  agri: agriImg,
  business: businessImg,
  image5,
  image6,
};

export default function EnglishTrackContent() {
  const { t } = useLanguage();
  const copy = (key) => t(`undergradTrack.english.${key}`);
  const requirements = [copy("req1"), copy("req2"), copy("req3")];
  return (
    <>
      <div className="ug-intro ug-intro--english">
        <span className="ug-badge ug-badge--english">{copy("badge")}</span>
        <h2>{copy("introTitle")}</h2>
        <p>{copy("introText")}</p>
        <div className="ug-req-chips">
          {requirements.map((req) => (
            <span key={req} className="ug-req-chip">
              <IoCheckmarkCircleOutline />
              {req}
            </span>
          ))}
        </div>
      </div>

      <div className="ug-partnership ug-partnership--english">
        <IoGlobeOutline />
        <span>{copy("partnership")}</span>
      </div>

      <div className="ug-stats ug-stats--english">
        <div className="ug-stat">
          <strong>{copy("stat1Value")}</strong>
          <span>{copy("stat1Label")}</span>
        </div>
        <div className="ug-stat">
          <strong>{copy("stat2Value")}</strong>
          <span>{copy("stat2Label")}</span>
        </div>
        <div className="ug-stat">
          <strong>{copy("stat3Value")}</strong>
          <span>{copy("stat3Label")}</span>
        </div>
      </div>

      <ProgramTimeline
        title={copy("programsTitle")}
        items={UNDERGRADUATE_PROGRAMS.map((program) => ({
          key: program.titleKey,
          img: PROGRAM_IMAGES[program.imgKey],
          title: t(`admissions.pages.${program.titleKey}`),
          tag: copy("stat2Value"),
          link: withTrackQuery(program.link, TRACK_ID),
        }))}
      />

      <div className="applications-box ug-cta ug-cta--english">
        <div className="ug-cta-text">
          <h3>{copy("ctaTitle")}</h3>
          <p>{t("undergradTrack.applyHint")}</p>
        </div>
        <button
          className="apply-btn"
          type="button"
          onClick={() => window.open("https://iau-admission.tilda.ws", "_blank")}
        >
          {t("common.startApplication")}
        </button>
      </div>
    </>
  );
}
