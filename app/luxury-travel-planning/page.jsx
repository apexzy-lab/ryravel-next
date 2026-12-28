import EditorialSourcePage from "../importedPages/EditorialSourcePage";
import source from "../importedPages/generated/luxury-travel-planning";
import { editorialMetadata, editorialService } from "../importedPages/route";

export const metadata = editorialMetadata(source, "/luxury-travel-planning", "luxury-travel-planning");

export default function LuxuryTravelPlanningPage() {
  return <EditorialSourcePage source={source} path="/luxury-travel-planning" service={editorialService("luxury-travel-planning")} />;
}
