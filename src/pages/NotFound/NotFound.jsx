import { Link } from "react-router-dom";
import { FiArrowLeft, FiHome, FiMail } from "react-icons/fi";
import { useLanguage } from "../../i18n/LanguageContext";
import "./NotFound.css";

/* Catch-all route. Hero styling (.ac-hero) comes from styles/inner-pages.css. */
export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="nf-page">
      <div className="ac-hero">
        <div className="ac-hero-content">
          <nav className="ac-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/" aria-label={t("common.home")}>
              <FiHome />
            </Link>
            <span aria-hidden="true">›</span>
            <span className="ac-current">404</span>
          </nav>
          <h1>{t("notFound.title")}</h1>
        </div>
      </div>

      <section className="nf-body">
        <div className="nf-card">
          <span className="nf-code" aria-hidden="true">404</span>
          <p className="nf-text">{t("notFound.text")}</p>
          <div className="nf-actions">
            <Link className="nf-btn nf-btn--primary" to="/">
              <FiHome aria-hidden="true" /> {t("notFound.home")}
            </Link>
            <Link className="nf-btn" to="/contact">
              <FiMail aria-hidden="true" /> {t("notFound.contact")}
            </Link>
            <button type="button" className="nf-btn nf-btn--ghost" onClick={() => window.history.back()}>
              <FiArrowLeft aria-hidden="true" /> {t("notFound.back")}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
