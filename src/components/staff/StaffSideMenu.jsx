import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import { fetchDepartments } from "../../api/staffApi";

// Departments rarely change; share one request between the staff pages.
let departmentsPromise = null;
function loadDepartments() {
  if (!departmentsPromise) {
    departmentsPromise = fetchDepartments().catch((e) => {
      departmentsPromise = null;
      throw e;
    });
  }
  return departmentsPromise;
}

/**
 * "Our team" side menu. Built from the departments in the admin, so every
 * link points to a department that exists. `prefix` is the page's CSS
 * namespace ("sdp" or "dcp").
 */
export default function StaffSideMenu({ prefix, departments: given }) {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [loaded, setLoaded] = useState([]);

  useEffect(() => {
    if (given) return undefined;
    let alive = true;
    loadDepartments()
      .then((list) => alive && setLoaded(list))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [given]);

  const departments = given || loaded;
  const items = [
    { label: t("dept.universityStaff"), href: "/staff" },
    ...departments.map((d) => ({ label: d.title, href: `/staff/${d.slug || d.id}` })),
  ];

  return (
    <div className={`${prefix}-sideCard`}>
      <h2 className={`${prefix}-sideTitle`}>{t("dept.ourTeam")}</h2>
      {items.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          className={`${prefix}-sideLink ${decodeURIComponent(pathname) === item.href ? "is-active" : ""}`}
        >
          <span className={`${prefix}-sideMark`} />
          {item.label}
        </Link>
      ))}
    </div>
  );
}
