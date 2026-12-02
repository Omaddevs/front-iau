// src/pages/News/NewsDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  IoCalendarOutline,
  IoEyeOutline,
  IoShareSocialOutline,
  IoHome,
  IoChevronForwardOutline,
  IoDownloadOutline,
  IoOpenOutline,
  IoArrowBackOutline,
  IoLinkOutline,
  IoPaperPlaneOutline,
  IoLogoFacebook,
  IoCheckmarkOutline,
} from "react-icons/io5";

import "./NewsDetail.css";
import { fetchNewsDetail } from "../../api/newsApi";
import { linkify } from "../../utils/linkify";
import Markdown from "../../components/Markdown";
import InnerContactCard from "../../components/InnerContactCard";

// University channels (footer buttons link here; the copy button copies this news URL)
const IAU_TELEGRAM = "https://t.me/iau_uz";
const IAU_FACEBOOK = "https://www.facebook.com/iau.uz";

const PLACEHOLDER_IMG = "https://placehold.co/800x450/1a6b3a/ffffff?text=IAU+News";

export default function NewsDetail() {
  const { id } = useParams();
  const { t } = useLanguage();
  const [news, setNews]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [copied, setCopied]   = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchNewsDetail(id)
      .then(setNews)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Reading progress bar
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [news]);

  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  // Copies this news page's own URL so it can be sent to someone.
  const copyLink = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(pageUrl);
      ok = true;
    } catch {
      // Fallback for browsers that block the Clipboard API
      const area = document.createElement("textarea");
      area.value = pageUrl;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      area.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      window.prompt(t("common.share"), pageUrl);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: news?.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(t("common.linkCopied"));
    }
  };

  const coverImg = news?.img || PLACEHOLDER_IMG;
  const galleryImages = news?.gallery_images ?? [];
  
  const uniqueUrls = new Set();
  const uniqueGalleryImages = [];
  galleryImages.forEach(img => {
      const url = typeof img === 'string' ? img : img.image;
      if (url && !uniqueUrls.has(url)) {
          uniqueUrls.add(url);
          uniqueGalleryImages.push(typeof img === 'string' ? { image: url } : img);
      }
  });

  return (
    <div className="nd-page">
      <div className="nd-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      {/* ── HERO ─────────────────────────────────── */}
      <div className="nd-hero">
        <div className="nd-hero-veil" />
        <div className="nd-hero-inner">
          <div className="nd-bc">
            <Link to="/"><IoHome className="nd-bc-home" /></Link>
            <IoChevronForwardOutline className="nd-bc-sep" />
            <Link to="/latest-news">{t("common.newsAndEvents")}</Link>
            <IoChevronForwardOutline className="nd-bc-sep" />
            <span>{t("newsDetail.breadNews")}</span>
          </div>
          <h1 className="nd-hero-title">
            {loading ? t("common.loading") : (news?.title ?? t("newsPage.heroTitle"))}
          </h1>
        </div>
      </div>

      {/* ── BODY ─────────────────────────────────── */}
      <div className="nd-body">

        {/* LEFT */}
        <div className="nd-left">

          {loading && (
            <div className="nd-loading">
              <div className="news-spinner" />
            </div>
          )}

          {error && (
            <div className="nd-error">
              <p>{t("common.failedToLoad")}</p>
              <Link to="/latest-news">{t("common.backToNews")}</Link>
            </div>
          )}

          {!loading && !error && news && (
            <article className="nd-card">
              {/* Meta row */}
              <header className="nd-card-head">
                <div className="nd-chips">
                  <span className="nd-chip">
                    <IoCalendarOutline /> {news.date}
                  </span>
                  <span className="nd-chip">
                    <IoEyeOutline /> {news.views}
                  </span>
                  {(news.categories || []).map((c) => (
                    <span key={c.id ?? c.name} className="nd-chip nd-chip--cat">{c.name}</span>
                  ))}
                </div>
                <button className="nd-share" onClick={handleShare}>
                  <IoShareSocialOutline /> {t("common.share")}
                </button>
              </header>

              {/* Cover image: shown whole (posters are often tall) */}
              <figure className="nd-cover">
                <img
                  src={coverImg}
                  alt={news.title}
                  onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                />
              </figure>

              <div className="nd-card-body">
                {/* Article body */}
                {news.body?.trim()
                  ? <Markdown className="nd-article nd-prose" text={news.body} skipHeading={news.title} />
                  : <div className="nd-article nd-prose"><p>{linkify(news.text, "t")}</p></div>}

                {/* Optional CTA: file download or external link from admin */}
                {news.button_text && news.button_url && (
                  <div className="nd-cta">
                    <a
                      className="nd-cta-btn"
                      href={news.button_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={
                        String(news.button_url).includes("button-download")
                          ? true
                          : undefined
                      }
                    >
                      {String(news.button_url).includes("button-download")
                        ? <IoDownloadOutline />
                        : <IoOpenOutline />}
                      {news.button_text}
                    </a>
                  </div>
                )}

                {/* Gallery */}
                {uniqueGalleryImages.length > 0 && (
                  <div className="nd-gallery">
                    {uniqueGalleryImages.length > 4 ? (
                      <Swiper
                        modules={[Pagination, Autoplay]}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3200, disableOnInteraction: false }}
                        spaceBetween={12}
                        slidesPerView={1}
                        breakpoints={{
                          480: { slidesPerView: 2 },
                          768: { slidesPerView: 3 },
                        }}
                        loop
                        className="nd-gallery-swiper"
                      >
                        {uniqueGalleryImages.map((item, i) => (
                          <SwiperSlide key={i}>
                            <div className="nd-gallery-thumb">
                              <img
                                src={item.image}
                                alt={item.caption || ""}
                                onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    ) : (
                      <div className="nd-gallery-grid">
                        {uniqueGalleryImages.map((item, i) => (
                          <div className="nd-gallery-thumb" key={i}>
                            <img
                              src={item.image}
                              alt={item.caption || ""}
                              onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Footer: back + share */}
                <footer className="nd-foot">
                  <Link to="/latest-news" className="nd-back">
                    <IoArrowBackOutline /> {t("common.backToNews").replace(/^←\s*/, "")}
                  </Link>
                  <div className="nd-share-row">
                    <a
                      className="nd-share-btn"
                      href={IAU_TELEGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="IAU Telegram"
                      title="IAU Telegram"
                    >
                      <IoPaperPlaneOutline />
                    </a>
                    <a
                      className="nd-share-btn"
                      href={IAU_FACEBOOK}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="IAU Facebook"
                      title="IAU Facebook"
                    >
                      <IoLogoFacebook />
                    </a>
                    <button
                      type="button"
                      className={`nd-share-btn ${copied ? "is-done" : ""}`}
                      onClick={copyLink}
                      aria-label={t("common.linkCopied")}
                      title={copied ? t("common.linkCopied") : t("common.share")}
                    >
                      {copied ? <IoCheckmarkOutline /> : <IoLinkOutline />}
                    </button>
                  </div>
                </footer>
              </div>
            </article>
          )}

          {!loading && !error && !news && (
            <div className="nd-error">
              <p>{t("common.noData")}</p>
              <Link to="/latest-news">{t("common.backToNews")}</Link>
            </div>
          )}
        </div>

        {/* RIGHT SIDEBAR */}
        <aside className="nd-sidebar">
          <div className="nd-sb-menu">
            <div className="nd-sb-title">{t("common.newsAndEvents")}</div>
            <ul>
              <li><Link to="/latest-news" className="active">{t("newsDetail.breadNews")}</Link></li>
              <li><Link to="/events">{t("common.upcomingEvents")}</Link></li>
            </ul>
          </div>

          <div className="nd-sb-menu nd-sb-categories">
            <div className="nd-sb-title">{t("newsDetail.categories")}</div>
            <ul className="nd-cat-list">
              {[
                { key: "catEvents",        name: t("newsDetail.catEvents") },
                { key: "catAnnouncements", name: t("newsDetail.catAnnouncements") },
                { key: "catResearch",      name: t("newsDetail.catResearch") },
                { key: "catStudentLife",   name: t("newsDetail.catStudentLife") },
                { key: "catPartnerships",  name: t("newsDetail.catPartnerships") },
                { key: "catInternational", name: t("newsDetail.catInternational") },
                { key: "catSports",        name: t("newsDetail.catSports") },
              ].map(({ key, name }) => {
                const isActive = news?.categories?.some(
                  (c) => c.name.toLowerCase() === key.replace("cat","").toLowerCase()
                );
                return (
                  <li key={key}>
                    <div className={`nd-cat-item ${isActive ? "active" : ""}`}>
                      {name}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <InnerContactCard />
        </aside>
      </div>
    </div>
  );
}
