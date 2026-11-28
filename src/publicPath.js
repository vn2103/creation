export function publicPath(path) {
  if (path?.startsWith('/') && !path.startsWith('//')) {
    return import.meta.env.BASE_URL + path.slice(1)
  }
  return path
}
