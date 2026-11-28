export const BASE_URL = import.meta.env.BASE_URL;

export const withBase = (path: string): string => {
  const cleanPath = path.replace(/^\/+/, "");
  return `${BASE_URL}${cleanPath}`;
};
