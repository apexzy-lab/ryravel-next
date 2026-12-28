import EditorialSourcePage from "../importedPages/EditorialSourcePage";
import source from "../importedPages/generated/luxury-wellness-retreats";
import { editorialMetadata, editorialService } from "../importedPages/route";

export const metadata = editorialMetadata(source, "/luxury-wellness-retreats", "luxury-wellness-retreats");

export default function LuxuryWellnessRetreatsPage() {
  return <EditorialSourcePage source={source} path="/luxury-wellness-retreats" service={editorialService("luxury-wellness-retreats")} />;
}
