import type { CatalogItem, MediaType } from "./tmdb";
export const imageUrl = (path: string | null | undefined, size = "w500") => path?.startsWith("/") ? `https://image.tmdb.org/t/p/${size}${path}` : null;
export const displayTitle = (item: Pick<CatalogItem, "title" | "name">) => item.title || item.name || "Untitled";
export const displayYear = (item: Pick<CatalogItem, "release_date" | "first_air_date">) => (item.release_date || item.first_air_date || "").slice(0, 4) || "TBA";
export const mediaLink = (type: MediaType, id: number) => `/${type}/${id}`;
