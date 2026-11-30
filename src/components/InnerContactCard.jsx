import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiSend } from "react-icons/fi";
import { useLanguage } from "../i18n/LanguageContext";
import campusImg from "../images/campus-hero.webp";

/* Sidebar "Have questions?" card used on all inner pages (styles: styles/inner-pages.css). */
export default function InnerContactCard() {
  const { t } = useLanguage();

  return (
    <div className="adm-contact-card" style={{ backgroundImage: `url(${campusImg})` }}>
      <h3>{t("innerPage.questionsTitle")}</h3>
      <p>{t("innerPage.questionsText")}</p>
      <a className="adm-contact-line" href="mailto:info@iau.uz">
        <FiMail aria-hidden="true" /> info@iau.uz
      </a>
      <a className="adm-contact-line" href="tel:+998555170071">
        <FiPhone aria-hidden="true" /> +998 (55) 517 00 71
      </a>
      <Link className="adm-contact-btn" to="/contact">
        <FiSend aria-hidden="true" /> {t("innerPage.questionsCta")}
      </Link>
    </div>
  );
}
