import { Fragment } from "react";
import { Link } from "react-router-dom";
import { FiChevronRight, FiHome } from "react-icons/fi";
import { useLanguage } from "../../i18n/LanguageContext";
import { ADMISSIONS_ROOT_PATH } from "./admissionsBreadcrumbPaths";

const Sep = () => (
  <span className="separator" aria-hidden="true">
    <FiChevronRight />
  </span>
);

export default function AdmissionsBreadcrumbs({ items = [] }) {
  const { t } = useLanguage();

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/" className="bc-home" aria-label="Home">
        <FiHome />
      </Link>
      <Sep />
      <Link to={ADMISSIONS_ROOT_PATH}>{t("admissions.breadAdmissions")}</Link>
      {items.map((item) => (
        <Fragment key={item.key ?? `${item.to ?? "current"}-${item.label}`}>
          <Sep />
          {item.current || !item.to ? (
            <span className={item.current ? "current" : undefined}>{item.label}</span>
          ) : (
            <Link to={item.to}>{item.label}</Link>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
