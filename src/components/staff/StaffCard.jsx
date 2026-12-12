import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IoMailOutline, IoCallOutline, IoClose } from "react-icons/io5";
import Markdown from "../Markdown";
import { useLanguage } from "../../i18n/LanguageContext";
import "./StaffCard.css";

const FALLBACK = "https://placehold.co/260x300/e2e8f0/94a3b8?text=IAU";
const FALLBACK_EMAIL = "info@iau.uz";
const MAIN_PHONE = "+998555170071";
const MAIN_PHONE_LABEL = "+998 (55) 517 00 71";

// Admins type one fact per line (e.g. "2002-2006 – ..."): show each line as
// its own paragraph, but keep "- item" / "1. item" lines together as lists.
const LIST_LINE = /^\s*([-*+]|\d+[.)])\s+/;
function toParagraphs(text) {
  const lines = String(text).replace(/\r\n?/g, "\n").split("\n");
  return lines
    .map((line, i) => {
      const next = lines[i + 1];
      const keepTight = next !== undefined && LIST_LINE.test(line) && LIST_LINE.test(next);
      return keepTight || next === undefined ? line : `${line}\n`;
    })
    .join("\n");
}

function StaffInfoModal({ member, title, text, emptyText, closeLabel, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div className="stc-modalOverlay" onClick={onClose}>
      <div
        className="stc-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${title} — ${member.name}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="stc-modalClose" onClick={onClose} aria-label={closeLabel}>
          <IoClose />
        </button>
        <div className="stc-modalHead">
          <div className="stc-modalKicker">
            <span className="stc-modalRule" aria-hidden="true" />
            <span>{title}</span>
            <span className="stc-modalRule stc-modalRule--end" aria-hidden="true" />
          </div>
          <h3 className="stc-modalName">{member.name}</h3>
          {member.position && <div className="stc-modalPos">{member.position}</div>}
        </div>
        <div className="stc-modalBody">
          {text?.trim()
            ? <Markdown text={toParagraphs(text)} />
            : <p className="stc-modalEmpty">{emptyText}</p>}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function StaffCard({ member }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(null); // "duties" | "bio" | null
  // Resized WebP copy first, then the original, then a placeholder.
  const sources = [member.photo_card, member.photo_src || member.photoUrl, FALLBACK].filter(Boolean);
  const [srcIndex, setSrcIndex] = useState(0);
  const src = sources[Math.min(srcIndex, sources.length - 1)];
  const email = member.email && member.email !== "#" ? member.email : FALLBACK_EMAIL;
  // The "phone" field holds the staff member's internal extension (e.g. "015").
  const ext = (member.phone || "").trim();
  const [phoneOpen, setPhoneOpen] = useState(false);
  const phoneRef = useRef(null);

  useEffect(() => {
    if (!phoneOpen) return undefined;
    const onDown = (e) => { if (!phoneRef.current?.contains(e.target)) setPhoneOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setPhoneOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [phoneOpen]);

  const tabs = {
    duties: { title: t("x.staffDuties"), text: member.duties },
    bio: { title: t("x.staffBio"), text: member.bio },
  };

  return (
    <article className="stc-card">
      <div className="stc-photoWrap">
        <img
          src={src}
          alt={member.name}
          className="stc-photo"
          width="210"
          height="300"
          loading="lazy"
          decoding="async"
          onError={() => setSrcIndex((i) => (i < sources.length - 1 ? i + 1 : i))}
        />
      </div>

      <div className="stc-body">
        <h3 className="stc-name">{member.name}</h3>
        <div className="stc-line" />
        <p className="stc-position">{member.position}</p>

        <div className="stc-actions">
          <button type="button" className="stc-btn" onClick={() => setOpen("duties")}>
            {tabs.duties.title}
          </button>
          <button type="button" className="stc-btn" onClick={() => setOpen("bio")}>
            {tabs.bio.title}
          </button>
        </div>

        <div className="stc-contacts">
          <a className="stc-contact" href={`mailto:${email}`} title={email} aria-label={`Email ${member.name}: ${email}`}>
            <IoMailOutline />
          </a>
          <div className={`stc-phoneWrap${phoneOpen ? " is-open" : ""}`} ref={phoneRef}>
            <div className="stc-phonePill" aria-hidden={!phoneOpen}>
              <a
                className="stc-phoneMain"
                href={`tel:${MAIN_PHONE}${ext ? `,${ext}` : ""}`}
                tabIndex={phoneOpen ? 0 : -1}
              >
                {MAIN_PHONE_LABEL}
              </a>
              {ext && (
                <span className="stc-phoneExt">
                  {t("x.staffExt")}: <b>{ext}</b>
                </span>
              )}
            </div>
            <button
              type="button"
              className="stc-contact stc-phoneBtn"
              onClick={() => setPhoneOpen((v) => !v)}
              aria-expanded={phoneOpen}
              aria-label={`${member.name}: ${MAIN_PHONE_LABEL}`}
            >
              <IoCallOutline />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <StaffInfoModal
          member={member}
          title={tabs[open].title}
          text={tabs[open].text}
          emptyText={t("x.staffInfoEmpty")}
          closeLabel={t("x.close")}
          onClose={() => setOpen(null)}
        />
      )}
    </article>
  );
}
