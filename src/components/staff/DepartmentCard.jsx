import { useState } from "react";
import { Link } from "react-router-dom";
import { IoChevronForwardOutline } from "react-icons/io5";
import "./DepartmentCard.css";
import { useLanguage } from "../../i18n/LanguageContext";

const PREVIEW_SIZE = 4;

function initials(name = "") {
  const parts = name.replace(/^(dr|prof)\.?\s+/i, "").trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase() || "IAU";
}

function Avatar({ member, index }) {
  // Small WebP copy first; if it is missing, try the original once.
  const sources = [member.photo_thumb, member.photo_src || member.photoUrl].filter(Boolean);
  const [attempt, setAttempt] = useState(0);
  const src = sources[attempt];

  return (
    <span className="sdc-avatar" style={{ zIndex: PREVIEW_SIZE - index }} title={member.name}>
      {src ? (
        <img
          src={src}
          alt=""
          width="56"
          height="56"
          loading="lazy"
          decoding="async"
          onError={() => setAttempt((n) => n + 1)}
        />
      ) : (
        <span className="sdc-avatar__initials">{initials(member.name)}</span>
      )}
    </span>
  );
}

export default function DepartmentCard({ department }) {
  const { t } = useLanguage();
  const members = department.preview_members || department.members || [];
  const preview = members.slice(0, PREVIEW_SIZE);
  const total = department.member_count ?? members.length;
  const extra = Math.max(0, total - preview.length);
  const linkId = department.slug || department.id;

  return (
    <article className="sdc-card">
      <Link className="sdc-link" to={`/staff/${linkId}`} aria-label={`Open ${department.title}`}>
        <h3 className="sdc-title">{department.title}</h3>
        <div className="sdc-line" />

        <div className="sdc-bottom">
          <div className="sdc-avatars" aria-hidden="true">
            {preview.map((member, i) => (
              <Avatar key={member.id ?? member.name} member={member} index={i} />
            ))}
            {extra > 0 && <span className="sdc-avatar sdc-avatar--more">+{extra}</span>}
          </div>

          <span className="sdc-more" title={t("common.seeMore")}>
            <IoChevronForwardOutline aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
