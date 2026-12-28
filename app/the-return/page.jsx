import EditorialSourcePage from "../importedPages/EditorialSourcePage";
import source from "../importedPages/generated/the-return";
import { editorialMetadata } from "../importedPages/route";

export const metadata = editorialMetadata(source, "/the-return");

export default function TheReturnPage() {
  return <EditorialSourcePage source={source} path="/the-return" />;
}
