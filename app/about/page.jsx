import EditorialSourcePage from "../importedPages/EditorialSourcePage";
import source from "../importedPages/generated/about";
import { editorialMetadata } from "../importedPages/route";

export const metadata = editorialMetadata(source, "/about");

export default function AboutPage() {
  return <EditorialSourcePage source={source} path="/about" />;
}
