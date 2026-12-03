// Numbered programme list (01, 02, …): image on the left, tag + title + "See more".
// Shared by the undergraduate tracks, Foundation and Postgraduate pages.
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import "./ProgramTimeline.css";

/**
 * @param {string} [title] Section heading
 * @param {{key: string, img: string, title: string, tag?: string, link?: string}[]} items
 */
export default function ProgramTimeline({ title, items }) {
  const { t } = useLanguage();

  return (
    <div className="pt-box">
      {title && <h2 className="pt-title">{title}</h2>}
      <div className="pt-list">
        {items.map((item, index) => (
          <article key={item.key} className="pt-item">
            <div className="pt-num">{String(index + 1).padStart(2, "0")}</div>
            <div className="pt-card">
              <div className="pt-img">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="pt-body">
                {item.tag && <span className="pt-tag">{item.tag}</span>}
                <h3>{item.title}</h3>
                {item.link && (
                  <Link to={item.link} className="pt-link">
                    {t("common.seeMore")} →
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
