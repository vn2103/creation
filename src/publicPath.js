export function publicPath(path) {
  if (path?.startsWith('/') && !path.startsWith('//')) {
    return import.meta.env.BASE_URL.replace(/\/$/, '') + path
  }
  return path
}
