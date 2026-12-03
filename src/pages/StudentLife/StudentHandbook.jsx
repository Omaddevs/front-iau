// src/pages/StudentLife/StudentHandbook.jsx
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  IoAdd,
  IoArrowForward,
  IoBookOutline,
  IoBusinessOutline,
  IoCallOutline,
  IoCheckmarkCircle,
  IoDocumentTextOutline,
  IoDownloadOutline,
  IoFlameOutline,
  IoGlobeOutline,
  IoHeartOutline,
  IoLaptopOutline,
  IoMailOutline,
  IoMedkitOutline,
  IoOpenOutline,
  IoPeopleOutline,
  IoSchoolOutline,
  IoShieldCheckmarkOutline,
  IoShieldOutline,
  IoWalletOutline,
  IoWarningOutline,
} from "react-icons/io5";
import { useLanguage } from "../../i18n/LanguageContext";
import InnerContactCard from "../../components/InnerContactCard";
import { HANDBOOK_CONTENT, HANDBOOK_PDF } from "./studentHandbookContent";
import "../StudentLife/AcademicCalendar.css";
import "./StudentHandbook.css";

const ICONS = {
  conduct: IoShieldCheckmarkOutline,
  regulations: IoDocumentTextOutline,
  partner: IoGlobeOutline,
  academic: IoSchoolOutline,
  welfare: IoHeartOutline,
  community: IoPeopleOutline,
  campus: IoBusinessOutline,
  it: IoLaptopOutline,
  finance: IoWalletOutline,
};

const EMERGENCY_ICONS = [IoFlameOutline, IoShieldOutline, IoMedkitOutline, IoWarningOutline];

export default function StudentHandbook() {
  const { t, lang } = useLanguage();
  const c = HANDBOOK_CONTENT[lang] || HANDBOOK_CONTENT.en;

  const [tab, setTab] = useState(c.categories[0].id);
  const [open, setOpen] = useState(c.categories[0].items[0].id);
  const [pdfOpen, setPdfOpen] = useState(false);
  const policiesRef = useRef(null);
  const pdfRef = useRef(null);

  const SIDEBAR_LINKS = [
    { label: t("nav.academicCalendar"), href: "/student-life/academic-calendar" },
    { label: t("nav.studentHandbook"), href: "/student-life/student-handbook", active: true },
    { label: t("nav.ecoActiveStudents"), href: "/student-life/ekofaol-talabalar" },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const category = c.categories.find((cat) => cat.id === tab) || c.categories[0];

  // Jump to a topic from a callout: switch tab, open the item, scroll to it.
  const goToTopic = (itemId) => {
    const cat = c.categories.find((x) => x.items.some((i) => i.id === itemId));
    if (!cat) return;
    setTab(cat.id);
    setOpen(itemId);
    requestAnimationFrame(() =>
      policiesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  };

  const showPdf = () => {
    setPdfOpen(true);
    requestAnimationFrame(() =>
      pdfRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  };

  return (
    <div className="academic-calendar-page shb-page">
      <div className="ac-hero">
        <div className="ac-hero-overlay" />
        <div className="ac-hero-content">
          <h1>{t("studentLife.heroStudentHandbook")}</h1>
        </div>
      </div>

      <div className="ac-container">
        <div className="ac-main shb-main">
          {/* ── Intro ─────────────────────────────────────── */}
          <section className="shb-intro">
            <div className="shb-intro__glow" aria-hidden="true" />
            <span className="shb-kicker">
              <IoBookOutline aria-hidden="true" /> {c.kicker}
            </span>
            <h2 className="shb-intro__title">{c.introTitle}</h2>
            <p className="shb-intro__text">{c.intro}</p>
            <div className="shb-intro__actions">
              <button type="button" className="shb-btn shb-btn--light" onClick={showPdf}>
                <IoBookOutline aria-hidden="true" /> {c.ctaRead}
              </button>
              <a className="shb-btn shb-btn--ghost" href={HANDBOOK_PDF} download>
                <IoDownloadOutline aria-hidden="true" /> {c.ctaDownload}
              </a>
            </div>
            <dl className="shb-stats">
              {c.stats.map((s) => (
                <div key={s.label} className="shb-stat">
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── Key callouts ──────────────────────────────── */}
          <section className="shb-callouts">
            {c.callouts.map((item) => {
              const Icon = ICONS[item.icon];
              const body = (
                <>
                  <span className="shb-callout__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="shb-callout__cta">
                    {item.cta}
                    {item.href ? <IoOpenOutline aria-hidden="true" /> : <IoArrowForward aria-hidden="true" />}
                  </span>
                </>
              );
              return item.href ? (
                <a key={item.title} className="shb-callout" href={item.href} target="_blank" rel="noopener noreferrer">
                  {body}
                </a>
              ) : (
                <button key={item.title} type="button" className="shb-callout" onClick={() => goToTopic(item.target)}>
                  {body}
                </button>
              );
            })}
          </section>

          {/* ── Policies and procedures ───────────────────── */}
          <section className="shb-policies" ref={policiesRef}>
            <header className="shb-head">
              <span className="shb-eyebrow">{c.policiesKicker}</span>
              <h2>{c.policiesTitle}</h2>
              <p>{c.policiesSub}</p>
            </header>

            <div className="shb-tabs" role="tablist">
              {c.categories.map((cat) => {
                const Icon = ICONS[cat.icon];
                const active = cat.id === tab;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`shb-tab ${active ? "is-active" : ""}`}
                    onClick={() => {
                      setTab(cat.id);
                      setOpen(cat.items[0].id);
                    }}
                  >
                    <Icon aria-hidden="true" />
                    <span>{cat.label}</span>
                    <em>{cat.items.length}</em>
                  </button>
                );
              })}
            </div>

            <div className="shb-accordion" role="tabpanel" key={category.id}>
              {category.items.map((item, idx) => {
                const isOpen = open === item.id;
                return (
                  <article key={item.id} className={`shb-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="shb-item__head"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : item.id)}
                    >
                      <span className="shb-item__num">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="shb-item__title">{item.title}</span>
                      <span className="shb-item__toggle">
                        <IoAdd aria-hidden="true" />
                      </span>
                    </button>
                    <div className="shb-item__panel">
                      <div className="shb-item__inner">
                        <p>{item.text}</p>
                        {item.points && (
                          <ul className="shb-points">
                            {item.points.map((p) => (
                              <li key={p}>
                                <IoCheckmarkCircle aria-hidden="true" />
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.note && <p className="shb-note">{item.note}</p>}
                        {(item.contact || item.link) && (
                          <div className="shb-item__foot">
                            {item.contact?.email && (
                              <a className="shb-chip" href={`mailto:${item.contact.email}`}>
                                <IoMailOutline aria-hidden="true" /> {item.contact.email}
                              </a>
                            )}
                            {item.link && (
                              <Link className="shb-chip shb-chip--solid" to={item.link.to}>
                                {item.link.label} <IoArrowForward aria-hidden="true" />
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ── Emergency + contacts ──────────────────────── */}
          <section className="shb-help">
            <div className="shb-emergency">
              <h2>{c.emergencyTitle}</h2>
              <p>{c.emergencySub}</p>
              <div className="shb-emergency__grid">
                {c.emergency.map((e, i) => {
                  const Icon = EMERGENCY_ICONS[i];
                  return (
                    <a key={e.num} className="shb-sos" href={`tel:${e.num}`}>
                      <Icon aria-hidden="true" />
                      <strong>{e.num}</strong>
                      <span>{e.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="shb-contacts">
              <h2>{c.contactsTitle}</h2>
              <ul>
                {c.contacts.map((ct) => (
                  <li key={ct.email}>
                    <span>{ct.label}</span>
                    <a href={`mailto:${ct.email}`}>
                      <IoMailOutline aria-hidden="true" /> {ct.email}
                    </a>
                  </li>
                ))}
              </ul>
              <a className="shb-contacts__call" href="tel:+998555170071">
                <IoCallOutline aria-hidden="true" /> +998 (55) 517 00 71
              </a>
            </div>
          </section>

          {/* ── Full PDF ──────────────────────────────────── */}
          <section className="shb-pdf" ref={pdfRef}>
            <div className="shb-pdf__bar">
              <span className="shb-pdf__icon">
                <IoDocumentTextOutline aria-hidden="true" />
              </span>
              <div className="shb-pdf__text">
                <h2>{c.pdfTitle}</h2>
                <p>{c.pdfText}</p>
              </div>
              <div className="shb-pdf__actions">
                <button type="button" className="shb-btn shb-btn--primary" onClick={() => setPdfOpen((v) => !v)}>
                  <IoBookOutline aria-hidden="true" /> {pdfOpen ? c.pdfHide : c.pdfShow}
                </button>
                <a className="shb-btn shb-btn--outline" href={HANDBOOK_PDF} download>
                  <IoDownloadOutline aria-hidden="true" /> PDF
                </a>
              </div>
            </div>
            {pdfOpen && (
              <iframe className="shb-pdf__frame" src={HANDBOOK_PDF} title={c.pdfTitle} />
            )}
          </section>
        </div>

        <aside className="ac-sidebar shb-sidebar">
          <div className="ac-sidebar-box">
            <h3>{t("studentLife.sidebar.title")}</h3>
            <ul className="ac-sidebar-links">
              {SIDEBAR_LINKS.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className={link.active ? "active" : ""}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <InnerContactCard />
        </aside>
      </div>
    </div>
  );
}
