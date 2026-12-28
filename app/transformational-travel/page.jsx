import EditorialSourcePage from "../importedPages/EditorialSourcePage";
import source from "../importedPages/generated/transformational-travel";
import { editorialMetadata } from "../importedPages/route";

export const metadata = editorialMetadata(source, "/transformational-travel");

export default function TransformationalTravelPage() {
  return <EditorialSourcePage source={source} path="/transformational-travel" />;
}
