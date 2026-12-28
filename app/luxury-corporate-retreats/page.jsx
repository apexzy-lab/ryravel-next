import EditorialSourcePage from "../importedPages/EditorialSourcePage";
import source from "../importedPages/generated/luxury-corporate-retreats";
import { editorialMetadata, editorialService } from "../importedPages/route";

export const metadata = editorialMetadata(source, "/luxury-corporate-retreats", "luxury-corporate-retreats");

export default function LuxuryCorporateRetreatsPage() {
  return <EditorialSourcePage source={source} path="/luxury-corporate-retreats" service={editorialService("luxury-corporate-retreats")} />;
}
