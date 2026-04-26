import { useMemo } from "react";

const VIEW_OPTIONS = [
  { id: "zh_cn", label: "简中" },
  { id: "zh_tw", label: "繁中" },
  { id: "parallel", label: "对照" }
];

function getLocalizedText(item, baseKey, lang) {
  return (
    item?.[`${baseKey}_${lang}`] ??
    item?.[`${baseKey}_zh_tw`] ??
    item?.[`${baseKey}_zh_cn`] ??
    item?.[`${baseKey}_en`] ??
    ""
  );
}

function getLocalizedArray(item, baseKey, lang) {
  const value =
    item?.[`${baseKey}_${lang}`] ??
    item?.[`${baseKey}_zh_tw`] ??
    item?.[`${baseKey}_zh_cn`] ??
    item?.[`${baseKey}_en`] ??
    [];

  return Array.isArray(value) ? value : [];
}

export default function PoemDetail({
  poem,
  region,
  relatedPoems = [],
  onBack,
  onSelectPoem,
  onSelectRegion,
  viewMode,
  onChangeViewMode
}) {
  

  const title = useMemo(() => {
    if (viewMode === "parallel") return poem.title_zh_tw;
    return getLocalizedText(poem, "title", viewMode);
  }, [poem, viewMode]);

  const excerpt = useMemo(() => {
    if (viewMode === "parallel") {
      return {
        zh: poem.excerpt_zh_tw || poem.excerpt_zh_cn || "",
        en: poem.excerpt_en || ""
      };
    }
    return getLocalizedText(poem, "excerpt", viewMode);
  }, [poem, viewMode]);

  const shortIntro = useMemo(() => {
    if (viewMode === "parallel") {
      return {
        zh: poem.short_intro_zh_tw || poem.short_intro_zh_cn || "",
        en: poem.short_intro_en || ""
      };
    }
    return getLocalizedText(poem, "short_intro", viewMode);
  }, [poem, viewMode]);

  const metaLang = viewMode === "parallel" ? "zh_tw" : viewMode;

  const ancientRegion = getLocalizedText(poem, "ancient_region", metaLang);
  const modernRegion = getLocalizedText(poem, "modern_region", metaLang);
  const locationNote = getLocalizedText(poem, "location_note", metaLang);

  const imageryTags = getLocalizedArray(poem, "imagery_tags", metaLang);
  const emotionTags = getLocalizedArray(poem, "emotion_tags", metaLang);
  const themeTags = getLocalizedArray(poem, "theme_tags", metaLang);

  const textBlocks = useMemo(() => {
    if (viewMode === "parallel") {
      const zhBlocks = getLocalizedArray(poem, "text", "zh_tw");
      const enBlocks = getLocalizedArray(poem, "text", "en");
      const maxLen = Math.max(zhBlocks.length, enBlocks.length);

      return Array.from({ length: maxLen }, (_, idx) => ({
        zh: zhBlocks[idx] || "",
        en: enBlocks[idx] || ""
      }));
    }

    return getLocalizedArray(poem, "text", viewMode);
  }, [poem, viewMode]);

  if (!poem) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 p-8">
        <div className="text-xl">未选择诗篇</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-10">
        <button
          onClick={onBack}
          className="mb-6 rounded-xl bg-white/5 px-4 py-2 text-sm text-stone-300 hover:bg-white/10"
        >
          ← 返回 Explore
        </button>

        <div className="mb-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm uppercase tracking-[0.22em] text-stone-400">
                Poem Detail
              </div>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-stone-50">
                {title}
              </h1>
              <div className="mt-2 text-sm text-stone-400">{poem.title_en}</div>
            </div>

            <div className="flex flex-wrap gap-2">
              {VIEW_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onChangeViewMode(item.id)}
                  className={`rounded-xl px-3 py-2 text-sm transition ${
                    viewMode === item.id
                      ? "bg-stone-100 text-stone-900"
                      : "bg-white/5 text-stone-300 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            {viewMode === "parallel" ? (
              <div className="space-y-4">
                <div>
                  <div className="mb-2 text-xs tracking-[0.22em] text-stone-500">
                    中文
                  </div>
                  <p className="whitespace-pre-line text-lg leading-8 text-amber-100">
                    {excerpt.zh}
                  </p>
                </div>

                {excerpt.en && (
                  <div className="border-t border-white/10 pt-4">
                    <div className="mb-2 text-xs tracking-[0.22em] text-stone-500">
                      English
                    </div>
                    <p className="whitespace-pre-line text-base leading-8 text-stone-300">
                      {excerpt.en}
                    </p>
                  </div>
                )}

                {shortIntro.zh && (
                  <div className="border-t border-white/10 pt-4">
                    <p className="whitespace-pre-line text-sm leading-7 text-stone-300">
                      {shortIntro.zh}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <>
                <p className="whitespace-pre-line text-lg leading-8 text-amber-100">
                  {excerpt}
                </p>
                {shortIntro && (
                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-stone-300">
                    {shortIntro}
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="mb-5 text-xl font-medium text-stone-100">正文</div>

            <div className="space-y-6">
              {textBlocks.length > 0 ? (
                viewMode === "parallel" ? (
                  textBlocks.map((stanza, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-black/20 p-5"
                    >
                      <div className="mb-4 text-xs tracking-[0.25em] text-stone-500">
                        第 {idx + 1} 章
                      </div>

                      <div className="space-y-5">
                        <div>
                          <div className="mb-2 text-xs tracking-[0.22em] text-stone-500">
                            中文
                          </div>
                          <p className="whitespace-pre-line text-lg leading-9 text-stone-100">
                            {stanza.zh || "—"}
                          </p>
                        </div>

                        <div className="border-t border-white/10 pt-4">
                          <div className="mb-2 text-xs tracking-[0.22em] text-stone-500">
                            English
                          </div>
                          <p className="whitespace-pre-line text-base leading-8 text-stone-300">
                            {stanza.en || "—"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  textBlocks.map((stanza, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-black/20 p-5"
                    >
                      <div className="mb-3 text-xs tracking-[0.25em] text-stone-500">
                        第 {idx + 1} 章
                      </div>
                      <p className="whitespace-pre-line text-lg leading-9 text-stone-100">
                        {stanza}
                      </p>
                    </div>
                  ))
                )
              ) : (
                <div className="rounded-2xl border border-dashed border-white/10 p-5 text-stone-400">
                  暂无正文内容
                </div>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="mb-4 text-xl font-medium text-stone-100">地域信息</div>
              <div className="space-y-3 text-sm leading-7 text-stone-300">
                <div>
                  <span className="text-stone-400">古地域：</span>
                  {ancientRegion || "—"}
                </div>
                <div>
                  <span className="text-stone-400">现代对应：</span>
                  {modernRegion || "—"}
                </div>
                <div>
                  <span className="text-stone-400">说明：</span>
                  <span className="whitespace-pre-line">{locationNote || "—"}</span>
                </div>
                {region && (
                  <div>
                    <span className="text-stone-400">所属区域：</span>
                    <button
                      onClick={() => onSelectRegion(region.id)}
                      className="ml-2 inline-flex rounded-lg bg-white/5 px-2.5 py-1 text-sm text-amber-100 hover:bg-white/10"
                    >
                      {getLocalizedText(region, "name", metaLang)}
                    </button>
                  </div>
                )}
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="mb-4 text-xl font-medium text-stone-100">意象与主题</div>

              <div className="space-y-4">
                <div>
                  <div className="mb-2 text-sm text-stone-400">意象</div>
                  <div className="flex flex-wrap gap-2">
                    {imageryTags.length ? (
                      imageryTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs text-stone-200"
                        >
                          {tag}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-stone-500">—</span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-2 text-sm text-stone-400">情绪</div>
                  <div className="flex flex-wrap gap-2">
                    {emotionTags.length ? (
                      emotionTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs text-stone-200"
                        >
                          {tag}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-stone-500">—</span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-2 text-sm text-stone-400">主题</div>
                  <div className="flex flex-wrap gap-2">
                    {themeTags.length ? (
                      themeTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs text-stone-200"
                        >
                          {tag}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-stone-500">—</span>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="mb-4 text-xl font-medium text-stone-100">相关诗篇</div>
              <div className="space-y-3">
                {relatedPoems.length ? (
                  relatedPoems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => onSelectPoem(item.id)}
                      className="block w-full text-left rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:bg-black/30 hover:border-white/20"
                    >
                      <div className="text-sm font-medium text-amber-100">
                        {getLocalizedText(item, "title", metaLang)}
                      </div>
                      <p className="mt-2 whitespace-pre-line text-sm leading-7 text-stone-300">
                        {getLocalizedText(item, "excerpt", metaLang)}
                      </p>
                    </button>
                  ))
                ) : (
                  <div className="text-sm text-stone-500">暂无相关诗篇</div>
                )}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}