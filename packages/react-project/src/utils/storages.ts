export function getLocalStorage<T>(key: string, defaultValue: T): T{
  const value = localStorage.getItem(key)

  if (value) {
    return JSON.parse(value) as T
  }

  return defaultValue
}


export function setLocalStorage<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}