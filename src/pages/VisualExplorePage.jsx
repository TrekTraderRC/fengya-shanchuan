import { useMemo, useState } from "react";
import regions from "../data/regions.json";
import poemsIndex from "../data/poems-index.json";
import poeticSpaces from "../data/poetic-spaces.json";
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

function PoeticMarkerIcon({ type }) {
  switch (type) {
    /* 水泽之境：三层波纹线 */
    case "ripple":
      return (
        <svg viewBox="0 0 24 24" className="poetic-marker-svg" aria-hidden="true">
          <path
            d="M6.5 8.2c1-.8 2-.8 3 0s2 .8 3 0 2-.8 3 0 2 .8 3 0"
            fill="none"
          />
          <path
            d="M4.8 12c1.3-1 2.6-1 3.9 0s2.6 1 3.9 0 2.6-1 3.9 0 2.6 1 3.9 0"
            fill="none"
          />
          <path
            d="M6.5 15.8c1-.8 2-.8 3 0s2 .8 3 0 2-.8 3 0 2 .8 3 0"
            fill="none"
          />
        </svg>
      );

    /* 桃林春野：更柔和的五瓣桃花 */
    case "blossom":
      return (
        <svg viewBox="0 0 24 24" className="poetic-marker-svg" aria-hidden="true">
          <ellipse cx="12" cy="7.1" rx="2.1" ry="3" fill="none" />
          <ellipse
            cx="15.8"
            cy="9.8"
            rx="2.1"
            ry="3"
            transform="rotate(55 15.8 9.8)"
            fill="none"
          />
          <ellipse
            cx="14.4"
            cy="14.3"
            rx="2.1"
            ry="3"
            transform="rotate(120 14.4 14.3)"
            fill="none"
          />
          <ellipse
            cx="9.6"
            cy="14.3"
            rx="2.1"
            ry="3"
            transform="rotate(-120 9.6 14.3)"
            fill="none"
          />
          <ellipse
            cx="8.2"
            cy="9.8"
            rx="2.1"
            ry="3"
            transform="rotate(-55 8.2 9.8)"
            fill="none"
          />
          <circle cx="12" cy="11.6" r="1.2" />
        </svg>
      );

    /* 田畴人间：稻穗 + 一缕炊烟 */
    case "harvest":
      return (
        <svg viewBox="0 0 24 24" className="poetic-marker-svg" aria-hidden="true">
          {/* 稻穗主杆 */}
          <path d="M10 18.2V6.4" fill="none" />
          {/* 左侧谷粒 */}
          <path d="M10 8.3c-1.5-.4-2.6-1.3-3.2-2.6" fill="none" />
          <path d="M10 10.7c-1.4-.4-2.4-1.2-3-2.3" fill="none" />
          <path d="M10 13.2c-1.3-.3-2.2-1-2.8-2" fill="none" />
          {/* 右侧谷粒 */}
          <path d="M10 9.5c1.4-.4 2.4-1.2 3-2.3" fill="none" />
          <path d="M10 12c1.3-.3 2.2-1 2.8-2" fill="none" />
          <path d="M10 14.5c1.2-.3 2-.9 2.6-1.8" fill="none" />
          {/* 炊烟 */}
          <path d="M15.8 17.8c1-1 1.1-2 .3-3.1-.5-.7-.5-1.4.1-2.2" fill="none" />
        </svg>
      );

    /* 风雪征途：剑 + 城垛，更有边塞感 */
    case "sword-wall":
      return (
        <svg viewBox="0 0 24 24" className="poetic-marker-svg" aria-hidden="true">
          {/* 剑 */}
          <path d="M12 4.8v8.6" fill="none" />
          <path d="M10.2 6.8H13.8" fill="none" />
          <path d="M10.8 13.4h2.4" fill="none" />
          <path d="M12 13.4v3.1" fill="none" />
          {/* 城垛 */}
          <path d="M6 17h12" fill="none" />
          <path d="M6.2 15.4h1.8v1.6H6.2z" />
          <path d="M9.1 15.4h1.8v1.6H9.1z" />
          <path d="M12.1 15.4h1.8v1.6H12.1z" />
          <path d="M15 15.4h1.8v1.6H15z" />
        </svg>
      );

    /* 宗庙礼乐：更清晰的悬钟 / 礼乐 */
    case "bell":
      return (
        <svg viewBox="0 0 24 24" className="poetic-marker-svg" aria-hidden="true">
          {/* 上梁 */}
          <path d="M6.5 6.2h11" fill="none" />
          {/* 悬挂 */}
          <path d="M9.2 6.2v2.1" fill="none" />
          <path d="M14.8 6.2v2.1" fill="none" />
          {/* 编钟主体 */}
          <path d="M9.1 8.3h5.8v6.2c0 2-1.4 3.2-2.9 3.2s-2.9-1.2-2.9-3.2z" />
          {/* 回响 */}
          <path d="M6.3 10.5c.7-.5 1.4-.8 2.2-.9" fill="none" />
          <path d="M17.7 10.5c-.7-.5-1.4-.8-2.2-.9" fill="none" />
        </svg>
      );

    /* 王畿旧梦：改成宫阙 / 王城门（保留 key 为 ding） */
    case "ding":
      return (
        <svg viewBox="0 0 24 24" className="poetic-marker-svg" aria-hidden="true">
          {/* 屋顶 */}
          <path d="M7 9.2L12 6l5 3.2" fill="none" />
          {/* 城门主体 */}
          <path d="M8.2 9.5h7.6v6.8H8.2z" />
          {/* 门洞 */}
          <path d="M10.6 16.3v-3.4c0-.9.6-1.5 1.4-1.5s1.4.6 1.4 1.5v3.4" fill="none" />
          {/* 两侧阙楼感 */}
          <path d="M6.6 10.3v5.2" fill="none" />
          <path d="M17.4 10.3v5.2" fill="none" />
          <path d="M6 15.7h12" fill="none" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className="poetic-marker-svg" aria-hidden="true">
          <circle cx="12" cy="12" r="3.2" />
        </svg>
      );
  }
}

function getField(item, key, fallback = "") {
  return item?.[key] || fallback;
}

function normalizePoemText(textValue) {
  if (Array.isArray(textValue)) return textValue;
  if (typeof textValue === "string") return textValue.split(/\n\s*\n/);
  return [];
}

function getSpaceName(space, viewMode) {
  if (!space) return "";
  if (viewMode === "zh_cn") return space.name_zh_cn || space.name_zh_tw || "";
  return space.name_zh_tw || space.name_zh_cn || "";
}

function getSpaceSubtitle(space, viewMode) {
  if (!space) return "";
  if (viewMode === "zh_cn") {
    return space.subtitle_zh_cn || space.subtitle_zh_tw || "";
  }
  return space.subtitle_zh_tw || space.subtitle_zh_cn || "";
}

function getSpaceEnglish(space) {
  return space?.name_en || "";
}

function getSpaceEnglishSubtitle(space) {
  return space?.subtitle_en || "";
}

export default function VisualExplorePage({
  viewMode,
  setViewMode,
  selectedRegionId,
  setSelectedRegionId,
  onEnterText,
  onSelectPoem,
}) {
  const [exploreMode, setExploreMode] = useState("poetic");
  const [hoveredRegionId, setHoveredRegionId] = useState(null);
  const [hoveredSpaceId, setHoveredSpaceId] = useState(null);
  const [selectedSpaceId, setSelectedSpaceId] = useState(null);
  const [activePoemId, setActivePoemId] = useState(null);
  const [activePoem, setActivePoem] = useState(null);
  const [isPoemLoading, setIsPoemLoading] = useState(false);
  const [poemLoadError, setPoemLoadError] = useState("");

  const field = langMap[viewMode] || langMap.zh_tw;

  const guofengRegions = useMemo(() => {
    return regions.filter((r) => r.type === "guofeng_region");
  }, []);

  const activeRegionId = hoveredRegionId || selectedRegionId;
  const activeSpaceId = hoveredSpaceId || selectedSpaceId;

  const activeRegion = useMemo(() => {
    return guofengRegions.find((r) => r.id === activeRegionId) || null;
  }, [activeRegionId, guofengRegions]);

  const selectedRegion = useMemo(() => {
    return guofengRegions.find((r) => r.id === selectedRegionId) || null;
  }, [selectedRegionId, guofengRegions]);

  const activeSpace = useMemo(() => {
    return poeticSpaces.find((space) => space.id === activeSpaceId) || null;
  }, [activeSpaceId]);

  const selectedSpace = useMemo(() => {
    return poeticSpaces.find((space) => space.id === selectedSpaceId) || null;
  }, [selectedSpaceId]);

  const selectedFocusPosition =
    exploreMode === "poetic"
      ? selectedSpace?.position
      : regionHotspots[selectedRegionId];

  const regionPoems = useMemo(() => {
    if (!selectedRegionId) return [];

    return poemsIndex
      .filter((p) => p.region_id === selectedRegionId)
      .sort((a, b) => (a.display_order || 999) - (b.display_order || 999));
  }, [selectedRegionId]);

  const spacePoems = useMemo(() => {
    if (!selectedSpace) return [];

    const poemIds = selectedSpace.poem_ids || [];
    const orderMap = new Map(poemIds.map((id, index) => [id, index]));

    return poemsIndex
      .filter((poem) => orderMap.has(poem.id))
      .sort((a, b) => orderMap.get(a.id) - orderMap.get(b.id));
  }, [selectedSpace]);

  const visiblePoems = exploreMode === "poetic" ? spacePoems : regionPoems;
  const selectedContext = exploreMode === "poetic" ? selectedSpace : selectedRegion;
  const activeContext = exploreMode === "poetic" ? activeSpace : activeRegion;

  const poemOrbitStyle = selectedFocusPosition
  ? {
      left: `${Math.min(84, Math.max(16, selectedFocusPosition.x))}%`,
      top: `${
        selectedFocusPosition.y > 68
          ? Math.max(18, selectedFocusPosition.y - 18)
          : Math.min(82, selectedFocusPosition.y + 12)
      }%`,
    }
  : {};

  const activePoemText = normalizePoemText(
    activePoem ? getField(activePoem, field.text) : []
  );

  const clearPoemState = () => {
    setActivePoemId(null);
    setActivePoem(null);
    setPoemLoadError("");
    setIsPoemLoading(false);
  };

  const clearAllSelection = () => {
    setHoveredRegionId(null);
    setHoveredSpaceId(null);
    setSelectedSpaceId(null);
    setSelectedRegionId(null);
    clearPoemState();
  };

  const handleSwitchExploreMode = (mode) => {
    setExploreMode(mode);
    setHoveredRegionId(null);
    setHoveredSpaceId(null);
    setSelectedSpaceId(null);
    setSelectedRegionId(null);
    clearPoemState();
  };

  const handleSelectSpace = (spaceId) => {
    setExploreMode("poetic");
    setSelectedSpaceId(spaceId);
    setSelectedRegionId(null);
    clearPoemState();
  };

  const handleSelectRegion = (regionId) => {
    setExploreMode("region");
    setSelectedRegionId(regionId);
    setSelectedSpaceId(null);
    clearPoemState();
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
    clearPoemState();
  };

  const visualSubtitle =
    exploreMode === "poetic"
      ? "在山河、气候与情绪之间，进入《诗经》的文化空间"
      : "在山河之间，重返《诗经》的地理世界";

  const pageClasses = [
    "visual-page",
    selectedSpaceId || selectedRegionId ? "region-active" : "",
    `explore-${exploreMode}`,
    exploreMode === "poetic" && activeSpace?.effect
      ? `active-effect-${activeSpace.effect}`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main className={pageClasses} onClick={clearAllSelection}>
      <img
        className="visual-map-bg"
        src={
          exploreMode === "poetic"
            ? "/images/poetic-landscape-bg.png"
            : "/images/map-bg-test.png"
        }
        alt="map"
        style={{
          transform: selectedFocusPosition
            ? `scale(1.12) translate(${(50 - selectedFocusPosition.x) * 0.35}%, ${
                (50 - selectedFocusPosition.y) * 0.25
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

      {exploreMode === "poetic" && activeSpace && (
        <div
          className={`poetic-climate-layer effect-${
            activeSpace.effect || activeSpace.climate || "mist"
          }`}
          aria-hidden="true"
        >
          <span className="climate-grain climate-grain-a" />
          <span className="climate-grain climate-grain-b" />
          <span className="climate-grain climate-grain-c" />
        </div>
      )}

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
          <p>{visualSubtitle}</p>
        </div>

        <div className="visual-actions">
          <div className="visual-mode-toggle" aria-label="探索模式">
            <button
              className={exploreMode === "poetic" ? "active" : ""}
              onClick={() => handleSwitchExploreMode("poetic")}
            >
              诗意山河
            </button>
            <button
              className={exploreMode === "region" ? "active" : ""}
              onClick={() => handleSwitchExploreMode("region")}
            >
              国风地理
            </button>
          </div>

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

      <section
        className="hotspot-layer"
        aria-label={exploreMode === "poetic" ? "诗意空间探索" : "诗经地域探索"}
      >
        {exploreMode === "poetic" &&
          poeticSpaces.map((space) => {
            const pos = space.position;
            if (!pos) return null;

            const isActive = selectedSpaceId === space.id;
            const isHovered = hoveredSpaceId === space.id;

            return (
              <div
                key={space.id}
                className={`region-field poetic-space-field effect-${
                  space.effect || space.climate || "mist"
                } ${isActive ? "active" : ""} ${isHovered ? "hovered" : ""}`}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                }}
              >
                <div className="region-glow" />
                <div className="energy-wave" />

                <button
                  className="region-hotspot"
                  onMouseEnter={() => setHoveredSpaceId(space.id)}
                  onMouseLeave={() => setHoveredSpaceId(null)}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleSelectSpace(space.id);
                  }}
                >
                  <span
                    className={`poetic-space-hotspot marker-${space.markerIcon || "default"} ${
                      isActive ? "active" : ""
                    }`}
                  >
                    <span className="poetic-space-marker" aria-hidden="true">
                      <span className="poetic-space-marker-glow" />
                      <span className="poetic-space-marker-core">
                        <PoeticMarkerIcon type={space.markerIcon} />
                      </span>
                    </span>

                    <span className="poetic-space-label">
                      {getSpaceName(space, viewMode)}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}

        {exploreMode === "region" &&
          guofengRegions.map((region) => {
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
                  onClick={(event) => {
                    event.stopPropagation();
                    handleSelectRegion(region.id);
                  }}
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

      {selectedContext && !activePoemId && visiblePoems.length > 0 && (
        <section
          className="poem-orbit"
          style={poemOrbitStyle}
          aria-label="当前诗域诗篇"
          onClick={(event) => event.stopPropagation()}
        >
          {visiblePoems.map((poem, index) => (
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
            className={`poem-scroll-stage ${
              exploreMode === "poetic" && selectedSpace?.effect
                ? `scroll-effect-${selectedSpace.effect}`
                : ""
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="verse-particles" />

            <div className="poem-image-slot">
              <div className="poem-scene-panel">
                {activePoem?.scene_image ? (
                  <img
                    src={activePoem.scene_image}
                    alt={`${activePoem.title_zh_cn || activePoem.title} 诗境图`}
                    className="poem-scene-image"
                  />
                ) : (
                  <div className="poem-scene-placeholder">
                    <div className="poem-scene-placeholder-title">诗境图</div>
                    <div className="poem-scene-placeholder-subtitle">后续可替换为对应配图</div>
                  </div>
                )}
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
                    {exploreMode === "poetic" && selectedSpace
                      ? getSpaceName(selectedSpace, viewMode)
                      : selectedRegion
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
                    <button onClick={closePoemStage}>
                      {exploreMode === "poetic" ? "返回诗境" : "返回此地"}
                    </button>
                    <button onClick={() => onSelectPoem?.(activePoem.id)}>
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
        {exploreMode === "poetic" ? (
          activeContext ? (
            <>
              <div className="panel-kicker">Poetic Space</div>

              <h2>{getSpaceName(activeContext, viewMode)}</h2>

              {viewMode === "parallel" && (
                <div className="panel-space-en">
                  {getSpaceEnglish(activeContext)}
                </div>
              )}

              <p>{getSpaceSubtitle(activeContext, viewMode)}</p>

              {viewMode === "parallel" && (
                <p className="en-text">{getSpaceEnglishSubtitle(activeContext)}</p>
              )}

              <div className="space-meta">
                <div>
                  <span>情绪</span>
                  <div className="space-chip-row">
                    {(activeContext.mood || []).map((item) => (
                      <em key={item} className="space-chip">
                        {item}
                      </em>
                    ))}
                  </div>
                </div>

                <div>
                  <span>意象</span>
                  <div className="space-chip-row">
                    {(activeContext.imagery || []).map((item) => (
                      <em key={item} className="space-chip">
                        {item}
                      </em>
                    ))}
                  </div>
                </div>
              </div>

              {selectedSpaceId === activeContext.id && (
                <div className="poem-scroll-list">
                  <div className="scroll-title">此境之诗</div>

                  {spacePoems.length > 0 ? (
                    spacePoems.map((poem) => (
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
                    <p className="empty-note">
                      此诗意空间的代表诗篇正在整理中。
                    </p>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="panel-kicker">Visual Explore</div>
              <h2>诗经山河舞台</h2>
              <p>
                点击水泽、桃林、田畴、风雪、宗庙与王畿等诗意空间，
                不是寻找精确坐标，而是进入《诗经》的气候、记忆与情绪。
              </p>
            </>
          )
        ) : activeContext ? (
          <>
            <div className="panel-kicker">
              {getField(activeContext, field.parent, "Guofeng")}
            </div>

            <h2>{getField(activeContext, field.name)}</h2>

            {viewMode === "parallel" ? (
              <>
                <p>{activeContext.description_zh_tw}</p>
                <p className="en-text">{activeContext.description_en}</p>
              </>
            ) : (
              <p>{getField(activeContext, field.desc)}</p>
            )}

            <div className="region-meta">
              <div>
                <span>古地</span>
                {getField(activeContext, field.ancient)}
              </div>
              <div>
                <span>今域</span>
                {getField(activeContext, field.modern)}
              </div>
            </div>

            {selectedRegionId === activeContext.id && (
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
            <h2>国风地理</h2>
            <p>
              点击地图上的地域光点，进入《国风》的山河场域。每一个区域，
              都是一组诗歌记忆的入口。
            </p>
          </>
        )}
      </aside>
    </main>
  );
}