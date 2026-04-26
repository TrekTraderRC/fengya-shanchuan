import { useMemo, useState } from "react";
import "./TextExplorePage.css";

const langMap = {
  zh_cn: {
    name: "name_zh_cn",
    desc: "description_zh_cn",
    poemTitle: "title_zh_cn",
    excerpt: "excerpt_zh_cn",
  },
  zh_tw: {
    name: "name_zh_tw",
    desc: "description_zh_tw",
    poemTitle: "title_zh_tw",
    excerpt: "excerpt_zh_tw",
  },
  parallel: {
    name: "name_zh_tw",
    desc: "description_zh_tw",
    poemTitle: "title_zh_tw",
    excerpt: "excerpt_zh_tw",
  },
};

const slides = [
  {
    id: "stage-map",
    title_zh_cn: "风雅山川 Explore Stage",
    title_zh_tw: "風雅山川 Explore Stage",
    title_en: "Fengya Shanchuan Explore Stage",
    desc_zh_cn: "从文字进入山河，从地域进入诗歌。",
    desc_zh_tw: "從文字進入山河，從地域進入詩歌。",
    desc_en: "Enter poetry through landscape and region.",
    image: "/images/map-bg-test.png",
  },
  {
    id: "guofeng",
    title_zh_cn: "十五国风",
    title_zh_tw: "十五國風",
    title_en: "Airs of the States",
    desc_zh_cn: "以十五个地域节点展开《国风》的诗歌世界。",
    desc_zh_tw: "以十五個地域節點展開《國風》的詩歌世界。",
    desc_en: "Explore the regional world of the Airs of the States.",
    image: "/images/map-bg-test.png",
  },
];

function getField(item, key, fallback = "") {
  return item?.[key] || fallback;
}

export default function TextExplorePage({
  poems,
  regions,
  selectedRegionId,
  onSelectRegion,
  onSelectPoem,
  viewMode,
  onChangeViewMode,
  onEnterVisualMode,
}) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [expandedSlide, setExpandedSlide] = useState(null);

  const field = langMap[viewMode] || langMap.zh_tw;

  const guofengRegions = useMemo(() => {
    return regions.filter((r) => r.type === "guofeng_region");
  }, [regions]);

  const filteredPoems = useMemo(() => {
    const list = selectedRegionId
      ? poems.filter((p) => p.region_id === selectedRegionId)
      : poems;

    return [...list].sort(
      (a, b) => (a.display_order || 999) - (b.display_order || 999)
    );
  }, [poems, selectedRegionId]);

  const activeSlide = slides[activeSlideIndex];

  const slideTitle =
    viewMode === "zh_cn"
      ? activeSlide.title_zh_cn
      : viewMode === "zh_tw"
        ? activeSlide.title_zh_tw
        : activeSlide.title_zh_tw;

  const slideDesc =
    viewMode === "zh_cn"
      ? activeSlide.desc_zh_cn
      : viewMode === "zh_tw"
        ? activeSlide.desc_zh_tw
        : activeSlide.desc_zh_tw;

  return (
    <main className="text-page">
      <header className="text-header">
        <div>
          <h1>风雅山川 · Explore</h1>
          <p>从列表页进入地图舞台：地域、诗篇与山河意象。</p>
        </div>

        <div className="text-actions">
          <button onClick={onEnterVisualMode}>返回山河</button>
          <button
            className={viewMode === "zh_cn" ? "active" : ""}
            onClick={() => onChangeViewMode("zh_cn")}
          >
            简中
          </button>
          <button
            className={viewMode === "zh_tw" ? "active" : ""}
            onClick={() => onChangeViewMode("zh_tw")}
          >
            繁中
          </button>
          <button
            className={viewMode === "parallel" ? "active" : ""}
            onClick={() => onChangeViewMode("parallel")}
          >
            对照
          </button>
        </div>
      </header>

      <section className="text-layout">
        <aside className="regions-column">
          <div className="section-title-row">
            <h2>Regions</h2>
            {selectedRegionId && (
              <button className="clear-btn" onClick={() => onSelectRegion(null)}>
                全部
              </button>
            )}
          </div>

          <p className="section-note">
            当前显示《国风》所属的十五地域。
          </p>

          <div className="region-list">
            {guofengRegions.map((region) => (
              <button
                key={region.id}
                className={`text-region-card ${
                  selectedRegionId === region.id ? "active" : ""
                }`}
                onClick={() => onSelectRegion(region.id)}
              >
                <h3>{getField(region, field.name)}</h3>

                {viewMode === "parallel" && (
                  <small>{region.name_en}</small>
                )}

                <p>
                  {viewMode === "parallel"
                    ? region.description_zh_tw
                    : getField(region, field.desc)}
                </p>

                {viewMode === "parallel" && (
                  <p className="en-text">{region.description_en}</p>
                )}
              </button>
            ))}
          </div>
        </aside>

        <section className="content-column">
          <section className="stage-slideshow">
            <button
              className="slide-nav left"
              onClick={() =>
                setActiveSlideIndex(
                  (activeSlideIndex - 1 + slides.length) % slides.length
                )
              }
            >
              ‹
            </button>

            <button
              className="slide-image-wrap"
              onClick={() => setExpandedSlide(activeSlide)}
            >
              <img src={activeSlide.image} alt={slideTitle} />
              <div className="slide-overlay">
                <div className="slide-kicker">Explore Stage</div>
                <h2>{slideTitle}</h2>
                <p>{slideDesc}</p>
                {viewMode === "parallel" && (
                  <p className="en-text">{activeSlide.desc_en}</p>
                )}
              </div>
            </button>

            <button
              className="slide-nav right"
              onClick={() =>
                setActiveSlideIndex((activeSlideIndex + 1) % slides.length)
              }
            >
              ›
            </button>

            <div className="slide-dots">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  className={index === activeSlideIndex ? "active" : ""}
                  onClick={() => setActiveSlideIndex(index)}
                />
              ))}
            </div>
          </section>

          <section className="poems-section">
            <div className="section-title-row">
              <h2>Poems</h2>
              <span>当前数量：{filteredPoems.length}</span>
            </div>

            <div className="poem-grid">
              {filteredPoems.map((poem) => (
                <button
                  key={poem.id}
                  className="text-poem-card"
                  onClick={() => onSelectPoem(poem.id)}
                >
                  <h3>
                    {viewMode === "parallel"
                      ? poem.title_zh_tw
                      : getField(poem, field.poemTitle)}
                  </h3>

                  {viewMode === "parallel" && <small>{poem.title_en}</small>}

                  <p>
                    {viewMode === "parallel"
                      ? poem.excerpt_zh_tw
                      : getField(poem, field.excerpt)}
                  </p>

                  {viewMode === "parallel" && (
                    <p className="en-text">{poem.excerpt_en}</p>
                  )}
                </button>
              ))}
            </div>
          </section>
        </section>
      </section>

      {expandedSlide && (
        <div
          className="slide-modal"
          onClick={() => setExpandedSlide(null)}
        >
          <div
            className="slide-modal-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setExpandedSlide(null)}
            >
              ×
            </button>
            <img src={expandedSlide.image} alt={expandedSlide.title_zh_tw} />
          </div>
        </div>
      )}
    </main>
  );
}