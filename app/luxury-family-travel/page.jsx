import EditorialSourcePage from "../importedPages/EditorialSourcePage";
import source from "../importedPages/generated/luxury-family-travel";
import { editorialMetadata, editorialService } from "../importedPages/route";

export const metadata = editorialMetadata(source, "/luxury-family-travel", "luxury-family-travel");

export default function LuxuryFamilyTravelPage() {
  return <EditorialSourcePage source={source} path="/luxury-family-travel" service={editorialService("luxury-family-travel")} />;
}
