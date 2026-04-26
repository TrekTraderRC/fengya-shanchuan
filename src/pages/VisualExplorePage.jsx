import { useMemo, useState } from "react";
import regions from "../data/regions.json";
import poemsIndex from "../data/poems-index.json";
import "./VisualExplorePage.css";

const poemModules = import.meta.glob("../data/poems/*/*.json");

const langMap = {
  zh_cn: {
    name: "name_zh_cn",
    parent: "parent_zh_cn",
    desc: "description_zh_cn",
    ancient: "ancient_state_zh_cn",
    modern: "modern_area_zh_cn",
    poemTitle: "title_zh_cn",
    poemExcerpt: "excerpt_zh_cn",
    poemIntro: "short_intro_zh_cn",
    text: "text_zh_cn",
  },
  zh_tw: {
    name: "name_zh_tw",
    parent: "parent_zh_tw",
    desc: "description_zh_tw",
    ancient: "ancient_state_zh_tw",
    modern: "modern_area_zh_tw",
    poemTitle: "title_zh_tw",
    poemExcerpt: "excerpt_zh_tw",
    poemIntro: "short_intro_zh_tw",
    text: "text_zh_tw",
  },
  parallel: {
    name: "name_zh_tw",
    parent: "parent_en",
    desc: "description_zh_tw",
    ancient: "ancient_state_zh_tw",
    modern: "modern_area_zh_tw",
    poemTitle: "title_zh_tw",
    poemExcerpt: "excerpt_zh_tw",
    poemIntro: "short_intro_zh_tw",
    text: "text_zh_tw",
  },
};

const regionHotspots = {
  "zhou-nan": { x: 46, y: 58 },
  "shao-nan": { x: 42, y: 62 },
  "bei-feng": { x: 55, y: 46 },
  "yong-feng": { x: 52, y: 50 },
  "wei-feng": { x: 57, y: 52 },
  "wang-feng": { x: 49, y: 55 },
  "zheng-feng": { x: 54, y: 57 },
  "qi-feng": { x: 65, y: 46 },
  "wei-state-feng": { x: 58, y: 42 },
  "tang-feng": { x: 46, y: 46 },
  "qin-feng": { x: 34, y: 55 },
  "chen-feng": { x: 58, y: 62 },
  "gui-feng": { x: 53, y: 61 },
  "cao-feng": { x: 61, y: 55 },
  "bin-feng": { x: 36, y: 48 },
};

function getField(item, key, fallback = "") {
  return item?.[key] || fallback;
}

function normalizePoemText(textValue) {
  if (Array.isArray(textValue)) return textValue;
  if (typeof textValue === "string") return textValue.split(/\n\s*\n/);
  return [];
}

export default function VisualExplorePage({
  viewMode,
  setViewMode,
  selectedRegionId,
  setSelectedRegionId,
  onEnterText,
  onSelectPoem,
}) {
  const [hoveredRegionId, setHoveredRegionId] = useState(null);
  const [activePoemId, setActivePoemId] = useState(null);
  const [activePoem, setActivePoem] = useState(null);
  const [isPoemLoading, setIsPoemLoading] = useState(false);
  const [poemLoadError, setPoemLoadError] = useState("");

  const selectedPos = regionHotspots[selectedRegionId];
  const field = langMap[viewMode] || langMap.zh_tw;

  const guofengRegions = useMemo(() => {
    return regions.filter((r) => r.type === "guofeng_region");
  }, []);

  const activeRegionId = hoveredRegionId || selectedRegionId;

  const activeRegion = useMemo(() => {
    return guofengRegions.find((r) => r.id === activeRegionId) || null;
  }, [activeRegionId, guofengRegions]);

  const selectedRegion = useMemo(() => {
    return guofengRegions.find((r) => r.id === selectedRegionId) || null;
  }, [selectedRegionId, guofengRegions]);

  const regionPoems = useMemo(() => {
    if (!selectedRegionId) return [];
    return poemsIndex
      .filter((p) => p.region_id === selectedRegionId)
      .sort((a, b) => (a.display_order || 999) - (b.display_order || 999));
  }, [selectedRegionId]);

  const activePoemText = normalizePoemText(
    activePoem ? getField(activePoem, field.text) : []
  );

  const handleSelectRegion = (regionId) => {
    setSelectedRegionId(regionId);
    setActivePoemId(null);
    setActivePoem(null);
    setPoemLoadError("");
  };

  const handleSelectPoemOnStage = async (poemIndexItem) => {
    setActivePoemId(poemIndexItem.id);
    setIsPoemLoading(true);
    setPoemLoadError("");

    try {
      const modulePath = `../data/poems/${poemIndexItem.subgroup_id}/${poemIndexItem.id}.json`;
      const loader = poemModules[modulePath];

      if (!loader) {
        throw new Error(`Cannot find poem file: ${modulePath}`);
      }

      const module = await loader();
      const fullPoem = {
        ...poemIndexItem,
        ...module.default,
      };

      setActivePoem(fullPoem);
    } catch (error) {
      console.error(error);
      setActivePoem(null);
      setPoemLoadError("诗篇正文加载失败，请检查单诗 JSON 文件路径。");
    } finally {
      setIsPoemLoading(false);
    }
  };

  const closePoemStage = () => {
    setActivePoemId(null);
    setActivePoem(null);
    setPoemLoadError("");
  };

  return (
    <main 
      className={`visual-page ${selectedRegionId ? "region-active" : ""}`}
      onClick={() => {
        setSelectedRegionId(null);
        setActivePoemId(null);
        setActivePoem(null);
        setPoemLoadError("");
      }}
    >
      <img
        className="visual-map-bg"
        src="/images/map-bg-test.png"
        alt="map"
        style={{
          transform: selectedPos
            ? `scale(1.12) translate(${(50 - selectedPos.x) * 0.35}%, ${
                (50 - selectedPos.y) * 0.25
              }%)`
            : "scale(1.04)",
        }}
      />

      <div className="seal-script-layer" aria-hidden="true">
        <span>風</span>
        <span>雅</span>
        <span>山</span>
        <span>川</span>
        <span>詩</span>
        <span>周</span>
        <span>秦</span>
        <span>豳</span>
        <span>水</span>
        <span>木</span>
        <span>鳥</span>
        <span>雲</span>
      </div>

      <div className="visual-vignette" />
      <div className="mist mist-a" />
      <div className="mist mist-b" />
      <div className="star-dust dust-a" />
      <div className="star-dust dust-b" />

      <header 
        className="visual-header"
        onClick={(event) => event.stopPropagation()}
      >
        <div>
          <h1>风雅山川</h1>
          <p>在山河之间，重返《诗经》的地理世界</p>
        </div>

        <div className="visual-actions">
          <button
            className={viewMode === "zh_cn" ? "active" : ""}
            onClick={() => setViewMode("zh_cn")}
          >
            简
          </button>
          <button
            className={viewMode === "zh_tw" ? "active" : ""}
            onClick={() => setViewMode("zh_tw")}
          >
            繁
          </button>
          <button
            className={viewMode === "parallel" ? "active" : ""}
            onClick={() => setViewMode("parallel")}
          >
            中英
          </button>
          <button className="text-btn" onClick={onEnterText}>
            文本浏览
          </button>
        </div>
      </header>

      <section className="hotspot-layer" aria-label="诗经地域探索">
        {guofengRegions.map((region) => {
          const pos = regionHotspots[region.id];
          if (!pos) return null;

          const isActive = selectedRegionId === region.id;
          const isHovered = hoveredRegionId === region.id;

          return (
            <div
              key={region.id}
              className={`region-field ${isActive ? "active" : ""} ${
                isHovered ? "hovered" : ""
              }`}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
              }}
            >
              <div className="region-glow" />
              <div className="energy-wave" />

              <button
                className="region-hotspot"
                onMouseEnter={() => setHoveredRegionId(region.id)}
                onMouseLeave={() => setHoveredRegionId(null)}
                onClick={(event) => { event.stopPropagation(); handleSelectRegion(region.id); }}
              >
                <span className="hotspot-pulse" />
                <span className="hotspot-label">
                  {getField(region, field.name)}
                </span>
              </button>
            </div>
          );
        })}
      </section>

      {selectedRegion && !activePoemId && (
        <section
          className="poem-orbit"
          aria-label="当前地域诗篇"
          onClick={(event) => event.stopPropagation()}
        >
          {regionPoems.map((poem, index) => (
            <button
              key={poem.id}
              className={`orbit-poem orbit-${index % 6}`}
              onClick={(event) => {
                event.stopPropagation();
                handleSelectPoemOnStage(poem);
              }}
            >
              <span className="orbit-title">
                {viewMode === "parallel"
                  ? poem.title_zh_tw
                  : getField(poem, field.poemTitle)}
              </span>
              {viewMode === "parallel" && (
                <span className="orbit-en">{poem.title_en}</span>
              )}
            </button>
          ))}
        </section>
      )}

      {activePoemId && (
        <section className="poem-stage-overlay" onClick={closePoemStage}>
          <div
            className="poem-scroll-stage"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="verse-particles" />

            <div className="poem-image-slot">
              <div className="image-placeholder">
                <span>诗境图</span>
                <small>后续可替换为对应配图</small>
              </div>
            </div>

            <div className="poem-scroll-content">
              {isPoemLoading && (
                <p className="poem-stage-intro">诗篇正在浮现……</p>
              )}

              {poemLoadError && (
                <p className="poem-stage-intro">{poemLoadError}</p>
              )}

              {activePoem && (
                <>
                  <div className="panel-kicker">
                    {selectedRegion
                      ? getField(selectedRegion, field.name)
                      : "Poem"}
                  </div>

                  <h2>
                    {viewMode === "parallel"
                      ? activePoem.title_zh_tw
                      : getField(activePoem, field.poemTitle)}
                  </h2>

                  {viewMode === "parallel" && (
                    <div className="poem-en-title">{activePoem.title_en}</div>
                  )}

                  <p className="poem-stage-intro">
                    {viewMode === "parallel"
                      ? activePoem.short_intro_zh_tw
                      : getField(activePoem, field.poemIntro)}
                  </p>

                  <div className="poem-verses">
                    {activePoemText.slice(0, 3).map((chapter, index) => (
                      <div key={index} className="verse-chapter">
                        {chapter.split("\n").map((line, lineIndex) => (
                          <p
                            key={lineIndex}
                            className="verse-line-reveal"
                            style={{
                              animationDelay: `${
                                index * 0.35 + lineIndex * 0.18
                              }s`,
                            }}
                          >
                            {line}
                          </p>
                        ))}

                        {viewMode === "parallel" &&
                          Array.isArray(activePoem.text_en) &&
                          activePoem.text_en[index] && (
                            <div className="verse-en">
                              {activePoem.text_en[index]
                                .split("\n")
                                .map((line, enIndex) => (
                                  <p key={enIndex}>{line}</p>
                                ))}
                            </div>
                          )}
                      </div>
                    ))}
                  </div>

                  <div className="poem-stage-actions">
                    <button onClick={closePoemStage}>返回诗域</button>
                    <button onClick={() => onSelectPoem(activePoem.id)}>
                      进入详情
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      <aside
        className={`visual-info-panel ${activePoemId ? "dimmed" : ""}`}
        onClick={(event) => event.stopPropagation()}
      >
        {activeRegion ? (
          <>
            <div className="panel-kicker">
              {getField(activeRegion, field.parent, "Guofeng")}
            </div>

            <h2>{getField(activeRegion, field.name)}</h2>

            {viewMode === "parallel" ? (
              <>
                <p>{activeRegion.description_zh_tw}</p>
                <p className="en-text">{activeRegion.description_en}</p>
              </>
            ) : (
              <p>{getField(activeRegion, field.desc)}</p>
            )}

            <div className="region-meta">
              <div>
                <span>古地</span>
                {getField(activeRegion, field.ancient)}
              </div>
              <div>
                <span>今域</span>
                {getField(activeRegion, field.modern)}
              </div>
            </div>

            {selectedRegionId === activeRegion.id && (
              <div className="poem-scroll-list">
                <div className="scroll-title">此地之诗</div>

                {regionPoems.length > 0 ? (
                  regionPoems.map((poem) => (
                    <button
                      key={poem.id}
                      className={`poem-scroll-item ${
                        activePoemId === poem.id ? "active" : ""
                      }`}
                      onClick={() => handleSelectPoemOnStage(poem)}
                    >
                      <span>
                        {viewMode === "parallel"
                          ? poem.title_zh_tw
                          : getField(poem, field.poemTitle)}
                      </span>

                      {viewMode === "parallel" ? (
                        <small>{poem.title_en}</small>
                      ) : (
                        <small>{getField(poem, field.poemExcerpt)}</small>
                      )}
                    </button>
                  ))
                ) : (
                  <p className="empty-note">此区域诗篇正在整理中。</p>
                )}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="panel-kicker">Visual Explore</div>
            <h2>诗经山河舞台</h2>
            <p>
              点击地图上的地域光点，进入《国风》的山河场域。每一个区域，都是一组诗歌记忆的入口。
            </p>
          </>
        )}
      </aside>
    </main>
  );
}