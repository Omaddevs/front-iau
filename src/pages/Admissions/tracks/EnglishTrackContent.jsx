import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  IoCheckmarkCircleOutline,
  IoGlobeOutline,
  IoSchoolOutline,
  IoWalletOutline,
} from "react-icons/io5";
import { useLanguage } from "../../../i18n/LanguageContext";
import ProgramTimeline from "../../../components/ProgramTimeline";
import agriImg from "../../../iau-images/3.png";
import businessImg from "../../../iau-images/4.png";
import image5 from "../../../iau-images/5.png";
import image6 from "../../../iau-images/6.png";
import foundAgriImg from "../../../iau-images/1.png";
import foundBusinessImg from "../../../iau-images/2.png";
import "./FoundationSection.css";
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
  const { hash } = useLocation();

  // Old /admissions/foundation links land here with #foundation
  useEffect(() => {
    if (hash !== "#foundation") return undefined;
    // Wait until the loading screen releases the page scroll lock.
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById("foundation");
      const locked = document.body.style.overflow === "hidden";
      if (el && !locked) {
        clearInterval(timer);
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (++tries > 50) {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [hash]);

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

      <section id="foundation" className="ug-foundation">
        <div className="ug-foundation-head">
          <span className="ug-badge ug-badge--english">{copy("foundBadge")}</span>
          <h2>{copy("foundTitle")}</h2>
          <p>{copy("foundIntro")}</p>
        </div>

        <ProgramTimeline
          title={copy("foundPathways")}
          items={[
            { key: "found-agri", img: foundAgriImg, title: t("admissionsExtra.breadAgri"), tag: copy("foundBadge"), link: "/admissions/agriculture" },
            { key: "found-business", img: foundBusinessImg, title: t("admissionsExtra.breadBusiness"), tag: copy("foundBadge"), link: "/admissions/business-management" },
          ]}
        />

        <div className="ug-foundation-grid">
          <div className="ug-foundation-card">
            <h3><IoSchoolOutline /> {t("admissions.tabEntry")}</h3>
            <p className="ug-foundation-pre">{t("adm.foundEntry")}</p>
          </div>
          <div className="ug-foundation-card">
            <h3><IoWalletOutline /> {copy("foundFees")}</h3>
            <ul className="ug-foundation-facts">
              <li>{t("adm.feeUzbYear")}</li>
              <li>{t("adm.feeIntlYear")}</li>
              <li>{t("adm.dur1yr")}</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="applications-box ug-cta ug-cta--english">
        <h3>{copy("ctaTitle")}</h3>
        <p>{t("undergradTrack.applyHint")}</p>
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
