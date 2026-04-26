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

export default function InfoPanel({
  selectedRegion,
  viewMode,
  filteredPoemCount
}) {
  if (!selectedRegion) {
    return (
      <aside className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
        <div className="mb-3 text-lg font-medium text-stone-100">当前舞台说明</div>
        <div className="space-y-3 text-sm leading-7 text-stone-300">
          <p>
            当前模式：
            <span className="ml-2 text-amber-100">
              {viewMode === "zh_cn"
                ? "简中"
                : viewMode === "zh_tw"
                ? "繁中"
                : "对照"}
            </span>
          </p>
          <p>当前显示诗篇数量：{filteredPoemCount}</p>
          <p>
            现在这一步的重点是先把 Explore 从列表页升级成“地图舞台”：
            地域热区、诗节点、右侧信息面板都已经接上，后面再继续换成真正的艺术地图底图。
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="mb-3 text-lg font-medium text-stone-100">
        {getLocalizedText(selectedRegion, "name", viewMode)}
      </div>

      <div className="mb-4 text-sm text-stone-400">
        {selectedRegion.name_en}
      </div>

      <p className="mb-4 text-sm leading-7 text-stone-300">
        {getLocalizedText(selectedRegion, "description", viewMode)}
      </p>

      <div className="space-y-3 text-sm leading-7 text-stone-300">
        <div>
          <span className="text-stone-400">古代归属：</span>
          {getLocalizedText(selectedRegion, "ancient_state", viewMode)}
        </div>
        <div>
          <span className="text-stone-400">现代对应：</span>
          {getLocalizedText(selectedRegion, "modern_area", viewMode)}
        </div>
      </div>
    </aside>
  );
}