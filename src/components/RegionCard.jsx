function getLocalizedText(item, baseKey, lang) {
  return (
    item?.[`${baseKey}_${lang}`] ??
    item?.[`${baseKey}_zh_tw`] ??
    item?.[`${baseKey}_zh_cn`] ??
    item?.[`${baseKey}_en`] ??
    ""
  );
}

export default function RegionCard({
  region,
  viewMode = "zh_tw",
  isActive = false,
  onClick
}) {
  const title =
    viewMode === "parallel"
      ? getLocalizedText(region, "name", "zh_tw")
      : getLocalizedText(region, "name", viewMode);

  const titleEn = region.name_en || "";

  const description =
    viewMode === "parallel"
      ? {
          zh: getLocalizedText(region, "description", "zh_tw"),
          en: getLocalizedText(region, "description", "en")
        }
      : getLocalizedText(region, "description", viewMode);

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-2xl border p-4 transition ${
        isActive
          ? "border-amber-200/40 bg-white/10"
          : "border-white/10 bg-white/5 hover:bg-white/10"
      }`}
    >
      <div className="text-xl font-medium text-stone-100">{title}</div>

      {(viewMode === "parallel" || viewMode === "zh_tw" || viewMode === "zh_cn") && titleEn ? (
        <div className="text-sm text-stone-400 mt-1">{titleEn}</div>
      ) : null}

      {viewMode === "parallel" ? (
        <div className="mt-3 space-y-3">
          <p className="text-sm text-stone-300">{description.zh}</p>
          {description.en && (
            <div className="border-t border-white/10 pt-3">
              <p className="text-sm text-stone-400">{description.en}</p>
            </div>
          )}
        </div>
      ) : (
        <p className="mt-3 text-sm text-stone-300">{description}</p>
      )}
    </button>
  );
}