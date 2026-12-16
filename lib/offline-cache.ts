"use client";

export function readOfflineCache<T>(key: string): T | null {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : null;
  } catch (error: unknown) {
    console.warn("No se pudo leer el contenido guardado para uso sin conexión.", error);
    return null;
  }
}

export function writeOfflineCache(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error: unknown) {
    console.warn("No se pudo guardar el contenido para uso sin conexión.", error);
  }
}

export function removeOfflineCache(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch (error: unknown) {
    console.warn("No se pudo quitar el contenido guardado para uso sin conexión.", error);
  }
}
