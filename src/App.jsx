import { useMemo, useState } from "react";
import poems from "./data/poems.json";
import regions from "./data/regions.json";
import VisualExplorePage from "./pages/VisualExplorePage";
import TextExplorePage from "./pages/TextExplorePage";
import PoemDetail from "./pages/PoemDetail";

export default function App() {
  const [pageMode, setPageMode] = useState("visual");
  const [selectedPoemId, setSelectedPoemId] = useState(null);
  const [selectedRegionId, setSelectedRegionId] = useState(null);
  const [viewMode, setViewMode] = useState("zh_tw");
  const [lastExploreMode, setLastExploreMode] = useState("visual");

  const selectedPoem = useMemo(
    () => poems.find((p) => p.id === selectedPoemId) || null,
    [selectedPoemId]
  );

  const selectedRegion = useMemo(() => {
    if (!selectedPoem) return null;
    return regions.find((r) => r.id === selectedPoem.region_id) || null;
  }, [selectedPoem]);

  const relatedPoems = useMemo(() => {
    if (!selectedPoem?.related_poems?.length) return [];
    return poems.filter(
      (p) =>
        selectedPoem.related_poems.includes(p.id) &&
        p.id !== selectedPoem.id
    );
  }, [selectedPoem]);

  if (pageMode === "detail" && selectedPoem) {
    return (
      <PoemDetail
        poem={selectedPoem}
        region={selectedRegion}
        relatedPoems={relatedPoems}
        onBack={() => setPageMode(lastExploreMode)}
        onSelectPoem={(poemId) => {
          setSelectedPoemId(poemId);
          setPageMode("detail");
        }}
        onSelectRegion={(regionId) => {
          setSelectedRegionId(regionId);
          setPageMode("text");
          setLastExploreMode("text");
        }}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
      />
    );
  }

  if (pageMode === "text") {
    return (
      <TextExplorePage
        poems={poems}
        regions={regions}
        onSelectPoem={(poemId) => {
          setSelectedPoemId(poemId);
          setPageMode("detail");
          setLastExploreMode("text");
        }}
        selectedRegionId={selectedRegionId}
        onSelectRegion={setSelectedRegionId}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onEnterVisualMode={() => {
          setPageMode("visual");
          setLastExploreMode("visual");
        }}
      />
    );
  }

  return (
    <VisualExplorePage
      viewMode={viewMode}
      setViewMode={setViewMode}
      selectedRegionId={selectedRegionId}
      setSelectedRegionId={setSelectedRegionId}
      onEnterText={() => {
        setPageMode("text");
        setLastExploreMode("text");
      }}
      onSelectPoem={(poemId) => {
        setSelectedPoemId(poemId);
        setPageMode("detail");
        setLastExploreMode("visual");
      }}
    />
  );
}