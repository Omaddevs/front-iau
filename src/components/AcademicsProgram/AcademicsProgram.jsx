import "./AcademicsProgram.css";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import {
  IoArrowForward,
  IoBookOutline,
  IoBusinessOutline,
  IoChevronForwardOutline,
  IoFlaskOutline,
  IoLibraryOutline,
  IoPeopleOutline,
  IoRibbonOutline,
  IoSchoolOutline,
} from "react-icons/io5";
import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import campusImg from "../../images/campus-hero.webp";

const ease = [0.22, 1, 0.36, 1];

/* "900+" → counts 0 → 900 once the tile scrolls into view, keeps the "+" */
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const target = parseInt(value, 10) || 0;
  const suffix = value.replace(/^\d+/, "");
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, target, {
      duration: 1.6,
      ease,
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

export default function AcademicsProgram() {
  const { t } = useLanguage();

  // Study pathway, in the order students progress through it
  const programCards = [
    { title: t("academics.foundation"), icon: <IoRibbonOutline />, link: "/admissions/undergraduate/english#foundation" },
    { title: t("academics.undergraduate"), icon: <IoFlaskOutline />, link: "/admissions/undergraduate/english" },
    { title: t("academics.postgraduate"), icon: <IoBookOutline />, link: "/admissions/postgraduate" },
  ];

  const statTiles = [
    { value: "900+", label: t("academics.students"), icon: <IoSchoolOutline /> },
    { value: "100+", label: t("academics.staff"), icon: <IoPeopleOutline /> },
    { value: "2", label: t("academics.faculties"), icon: <IoBusinessOutline /> },
    { value: "13", label: t("academics.programmes"), icon: <IoLibraryOutline /> },
  ];

  const group = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };
  const rise = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
  };

  return (
    <motion.section
      className="apg"
      aria-label="Academics and Program"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={group}
    >
      <div className="apg__container">
        {/* ── Heading: same pattern as News / Events sections ── */}
        <motion.header className="apg__head" variants={rise}>
          <div>
            <span className="apg__eyebrow">
              <span className="apg__eyebrow-line" aria-hidden="true" />
              {t("academics.eyebrow")}
            </span>
            <h2 className="apg__title">
              {t("academics.title")} <span>{t("academics.titleHighlight")}</span>
            </h2>
          </div>
          <Link className="apg__all" to="/admissions/how-to-apply">
            {t("academics.exploreAll")} <IoChevronForwardOutline />
          </Link>
        </motion.header>

        {/* ── About + numbers ── */}
        <div className="apg__bottom">
          <motion.article
            className="apg-about"
            style={{ backgroundImage: `url(${campusImg})` }}
            variants={rise}
          >
            <span className="apg-about__glow" aria-hidden="true" />
            <div className="apg-about__body">
              <span className="apg-about__label">IAU</span>
              <h3 className="apg-about__title">
                {t("x.aboutTitle")} <span>{t("x.aboutTitleSpan")}</span>
              </h3>
              <p className="apg-about__text">{t("x.aboutText")}</p>
              <Link className="apg-about__btn" to="/about">
                {t("news.seeMore")} <IoChevronForwardOutline />
              </Link>
            </div>
          </motion.article>

          <motion.div className="apg-stats" variants={group}>
            {statTiles.map((tile) => (
              <motion.article className="apg-stat" key={tile.label} variants={rise}>
                <span className="apg-stat__icon" aria-hidden="true">
                  {tile.icon}
                </span>
                <p className="apg-stat__value">
                  <CountUp value={tile.value} />
                </p>
                <p className="apg-stat__label">{tile.label}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
        {/* ── Study pathway ── */}
        <motion.ol className="apg-path" variants={group}>
          {programCards.map((card) => (
            <motion.li className="apg-step" key={card.link} variants={rise}>
              <Link className="apg-step__card" to={card.link}>
                <span className="apg-step__top">
                  <span className="apg-step__icon" aria-hidden="true">
                    {card.icon}
                  </span>
                </span>
                <span className="apg-step__title">{card.title}</span>
                <span className="apg-step__more">
                  {t("news.seeMore")}
                  <span className="apg-step__arrow" aria-hidden="true">
                    <IoArrowForward />
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ol>

      </div>
    </motion.section>
  );
}
