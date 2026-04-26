function getLocalizedText(item, baseKey, lang) {
  return (
    item?.[`${baseKey}_${lang}`] ??
    item?.[`${baseKey}_zh_tw`] ??
    item?.[`${baseKey}_zh_cn`] ??
    item?.[`${baseKey}_en`] ??
    ""
  );
}

export default function PoemCard({ poem, viewMode = "zh_tw", onClick }) {
  const title =
    viewMode === "parallel"
      ? getLocalizedText(poem, "title", "zh_tw")
      : getLocalizedText(poem, "title", viewMode);

  const titleEn = poem.title_en || "";

  const excerpt =
    viewMode === "parallel"
      ? {
          zh: getLocalizedText(poem, "excerpt", "zh_tw"),
          en: getLocalizedText(poem, "excerpt", "en")
        }
      : getLocalizedText(poem, "excerpt", viewMode);

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-2xl border border-white/10 p-4 bg-white/5 hover:bg-white/10 transition"
    >
      <div className="text-lg font-medium text-stone-100">{title}</div>

      {(viewMode === "parallel" || viewMode === "zh_tw" || viewMode === "zh_cn") && titleEn ? (
        <div className="text-sm text-stone-400 mt-1">{titleEn}</div>
      ) : null}

      {viewMode === "parallel" ? (
        <div className="mt-3 space-y-3">
          <p className="text-sm text-stone-300">
            {excerpt.zh || "暂无摘句"}
          </p>
          {excerpt.en && (
            <div className="border-t border-white/10 pt-3">
              <p className="text-sm text-stone-400">{excerpt.en}</p>
            </div>
          )}
        </div>
      ) : (
        <p className="mt-3 text-sm text-stone-300">
          {excerpt || "暂无摘句"}
        </p>
      )}
    </button>
  );
}