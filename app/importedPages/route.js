import { commercialServices } from "../commercialServices";
import { buildMetadata } from "../seo";

export function editorialMetadata(source, path, serviceKey) {
  const service = serviceKey ? commercialServices[serviceKey] : null;
  return buildMetadata({
    title: source.title.replace(/\s*[|·]\s*Ryravel$/, ""),
    description: source.description,
    path,
    keywords: service?.keywords,
  });
}

export function editorialService(key) {
  return key ? commercialServices[key] : null;
}
