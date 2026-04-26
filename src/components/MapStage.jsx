function getLocalizedText(item, baseKey, lang) {
  const actualLang = lang === "parallel" ? "zh_tw" : lang;
  return (
    item?.[`${baseKey}_${actualLang}`] ??
    item?.[`${baseKey}_zh_tw`] ??
    item?.[`${baseKey}_zh_cn`] ??
    item?.[`${baseKey}_en`] ??
    ""
  );
}

const REGION_STAGE_POSITIONS = {
  "zhou-nan": { left: "46%", top: "43%", size: "150px" },
  "shao-nan": { left: "52%", top: "45%", size: "130px" },
  "bei-feng": { left: "54%", top: "30%", size: "120px" },
  "yong-feng": { left: "57%", top: "33%", size: "110px" },
  "wei-feng": { left: "60%", top: "31%", size: "125px" },
  "wang-feng": { left: "48%", top: "38%", size: "115px" },
  "zheng-feng": { left: "55%", top: "42%", size: "120px" },
  "qi-feng": { left: "72%", top: "28%", size: "135px" },
  "wei-state-feng": { left: "39%", top: "40%", size: "120px" },
  "tang-feng": { left: "41%", top: "29%", size: "120px" },
  "qin-feng": { left: "28%", top: "45%", size: "155px" },
  "chen-feng": { left: "63%", top: "48%", size: "115px" },
  "gui-feng": { left: "57%", top: "44%", size: "105px" },
  "cao-feng": { left: "66%", top: "36%", size: "105px" },
  "bin-feng": { left: "34%", top: "34%", size: "120px" }
};

function getPoemNodeStyle(poem) {
  const map = {
    "water-mist": "bg-cyan-200 shadow-[0_0_20px_rgba(165,243,252,0.5)]",
    "spring-blossom": "bg-pink-200 shadow-[0_0_20px_rgba(251,207,232,0.5)]",
    "river-distance": "bg-sky-200 shadow-[0_0_20px_rgba(186,230,253,0.5)]",
    "desolate-bird": "bg-amber-200 shadow-[0_0_18px_rgba(253,230,138,0.45)]",
    "journey-dust": "bg-rose-200 shadow-[0_0_18px_rgba(254,205,211,0.45)]",
    "plain-light": "bg-yellow-100 shadow-[0_0_18px_rgba(254,249,195,0.45)]",
    "morning-life": "bg-lime-200 shadow-[0_0_18px_rgba(217,249,157,0.45)]",
    "courtyard-light": "bg-orange-100 shadow-[0_0_18px_rgba(254,215,170,0.45)]",
    "field-seasons": "bg-green-200 shadow-[0_0_18px_rgba(187,247,208,0.45)]",
    "return-mountain": "bg-stone-200 shadow-[0_0_18px_rgba(231,229,228,0.45)]",
    "earth-labor": "bg-amber-300 shadow-[0_0_18px_rgba(252,211,77,0.45)]"
  };

  return map[poem.visual_theme] || "bg-stone-100 shadow-[0_0_18px_rgba(255,255,255,0.35)]";
}

export default function MapStage({
  regions,
  poems,
  selectedRegionId,
  onSelectRegion,
  onSelectPoem,
  viewMode
}) {
  const guofengRegions = regions.filter((r) => r.type === "guofeng_region");

  return (
    <section className="rounded-[2rem] border border-white/10 bg-stone-900/70 p-3 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,#d8b88f_0%,#c79b6d_18%,#8f6544_56%,#5d4430_100%)]">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:36px_36px]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_25%,rgba(255,255,255,0.22),transparent_18%),radial-gradient(circle_at_74%_18%,rgba(16,185,129,0.18),transparent_16%),radial-gradient(circle_at_60%_66%,rgba(59,130,246,0.16),transparent_18%),radial-gradient(circle_at_36%_70%,rgba(245,158,11,0.16),transparent_16%)]" />

        {/* 伪山河底层 */}
        <div className="absolute left-[16%] top-[22%] h-[26%] w-[16%] rounded-[45%] bg-[#355f67]/85 blur-[2px]" />
        <div className="absolute left-[30%] top-[24%] h-[34%] w-[28%] rounded-[48%] bg-[#5a7f61]/70 blur-[2px]" />
        <div className="absolute left-[49%] top-[17%] h-[42%] w-[30%] rounded-[47%] bg-[#3c6a75]/70 blur-[2px]" />
        <div className="absolute left-[28%] top-[51%] h-[24%] w-[36%] rounded-[48%] bg-[#8a5d33]/90 blur-[2px]" />
        <div className="absolute left-[56%] top-[48%] h-[28%] w-[24%] rounded-[48%] bg-[#7d5332]/80 blur-[2px]" />
        <div className="absolute left-[40%] top-[42%] h-[1.2%] w-[17%] rounded-full bg-sky-300/70 blur-[1px]" />
        <div className="absolute left-[54%] top-[45%] h-[1.2%] w-[14%] rounded-full bg-sky-300/70 blur-[1px]" />
        <div className="absolute left-[58%] top-[28%] h-[16%] w-[1%] rounded-full bg-sky-200/60 blur-[1px]" />

        <div className="absolute left-1/2 top-4 z-20 -translate-x-1/2 rounded-2xl border border-black/10 bg-[#f3dfc3]/80 px-5 py-3 text-center text-stone-800 shadow-xl backdrop-blur">
          <div className="text-xl font-semibold tracking-[0.2em]">风雅山川</div>
          <div className="mt-1 text-xs tracking-[0.2em] text-stone-600">Explore Stage</div>
        </div>

        {/* 地域热区 */}
        {guofengRegions.map((region) => {
          const pos = REGION_STAGE_POSITIONS[region.id];
          if (!pos) return null;

          const active = selectedRegionId === region.id;

          return (
            <button
              key={region.id}
              onClick={() => onSelectRegion(active ? null : region.id)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition ${
                active
                  ? "border-amber-200/60 bg-white/15"
                  : "border-white/10 bg-white/8 hover:bg-white/12"
              }`}
              style={{
                left: pos.left,
                top: pos.top,
                width: pos.size,
                height: pos.size
              }}
            >
              <div className="absolute inset-2 rounded-full border border-white/10" />
              <div className="absolute left-1/2 top-1/2 w-24 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-black/35 px-2 py-1 text-center text-xs text-stone-100 shadow-lg">
                {getLocalizedText(region, "name", viewMode)}
              </div>
            </button>
          );
        })}

        {/* 诗节点 */}
        {poems.map((poem, idx) => {
          const regionPos = REGION_STAGE_POSITIONS[poem.region_id];
          if (!regionPos) return null;

          const offsetX = ((idx % 3) - 1) * 18;
          const offsetY = Math.floor(idx % 4) * 14 - 10;

          return (
            <button
              key={poem.id}
              onClick={() => onSelectPoem(poem.id)}
              className={`absolute z-30 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white/10 transition hover:scale-110 ${getPoemNodeStyle(
                poem
              )}`}
              style={{
                left: `calc(${regionPos.left} + ${offsetX}px)`,
                top: `calc(${regionPos.top} + ${offsetY}px)`
              }}
              title={getLocalizedText(poem, "title", viewMode)}
            />
          );
        })}
      </div>
    </section>
  );
}