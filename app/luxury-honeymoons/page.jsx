import EditorialSourcePage from "../importedPages/EditorialSourcePage";
import source from "../importedPages/generated/luxury-honeymoons";
import { editorialMetadata, editorialService } from "../importedPages/route";

export const metadata = editorialMetadata(source, "/luxury-honeymoons", "luxury-honeymoons");

export default function LuxuryHoneymoonsPage() {
  return <EditorialSourcePage source={source} path="/luxury-honeymoons" service={editorialService("luxury-honeymoons")} />;
}
