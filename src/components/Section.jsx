import "./Section.css";
import { motion } from "framer-motion";
import President from "../images/president.jpg";
import Gerb from "../images/gerb.png";
import Pattern from "../images/sectionImage.jpg";
import { useLanguage } from "../i18n/LanguageContext";

export default function VisionSection() {
  const easePro = [0.22, 1, 0.36, 1];
  const { t } = useLanguage();

  const wrap = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const card = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easePro } },
  };

  const rise = {
    hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: easePro } },
  };

  const photo = {
    hidden: { opacity: 0, scale: 1.06 },
    show: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: easePro } },
  };

  return (
    <motion.section
      className="vision-section"
      style={{ "--vision-pattern": `url(${Pattern})` }}
      variants={wrap}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="vision-container">
        <motion.figure className="vision-card" variants={card}>
          <span className="vision-glow vision-glow--blue" aria-hidden="true" />
          <span className="vision-glow vision-glow--teal" aria-hidden="true" />

          <motion.div className="vision-photo" variants={photo}>
            <img src={President} alt={t("section.president")} />
          </motion.div>

          <motion.div className="vision-content" variants={wrap}>
            <motion.span className="vision-eyebrow" variants={rise}>
              <span className="vision-eyebrow-line" aria-hidden="true" />
              {t("section.eyebrow")}
            </motion.span>

            <motion.svg
              className="vision-mark"
              viewBox="0 0 64 48"
              aria-hidden="true"
              variants={rise}
            >
              <defs>
                <linearGradient id="visionMarkGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#4a7ec7" />
                  <stop offset="100%" stopColor="#1eb894" />
                </linearGradient>
              </defs>
              <path
                fill="url(#visionMarkGrad)"
                d="M0 48V28.6C0 12.7 7.3 3.2 21.9 0l2.9 5.8C17 8.4 13.2 13.3 12.7 20.6H25V48H0Zm39 0V28.6C39 12.7 46.3 3.2 60.9 0l2.9 5.8C56 8.4 52.2 13.3 51.7 20.6H64V48H39Z"
              />
            </motion.svg>

            <motion.blockquote className="vision-quote" variants={rise}>
              {t("section.quote")}
            </motion.blockquote>

            <motion.figcaption className="vision-author" variants={rise}>
              <span className="vision-gerb">
                <img src={Gerb} alt="" />
              </span>
              <span className="vision-author-info">
                <strong>{t("section.president")}</strong>
                <span>{t("section.presidentTitle")}</span>
              </span>
            </motion.figcaption>
          </motion.div>

          <span className="vision-flag" aria-hidden="true" />
        </motion.figure>
      </div>
    </motion.section>
  );
}
