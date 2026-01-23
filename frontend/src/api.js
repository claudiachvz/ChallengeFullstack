const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api'

export function api(path, opts={}){
  return fetch(BASE + path, opts)
}
