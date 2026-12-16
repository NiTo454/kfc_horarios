"use client";

import { useSyncExternalStore } from "react";

const subscribers = new Set<() => void>();
let hasNetworkFailure = false;
let eventsRegistered = false;

function notifySubscribers() {
  for (const subscriber of subscribers) subscriber();
}

function subscribe(callback: () => void) {
  subscribers.add(callback);
  if (!eventsRegistered) {
    eventsRegistered = true;
    window.addEventListener("online", () => {
      hasNetworkFailure = false;
      notifySubscribers();
    });
    window.addEventListener("offline", () => {
      hasNetworkFailure = true;
      notifySubscribers();
    });
  }
  return () => {
    subscribers.delete(callback);
  };
}

function getSnapshot() {
  return navigator.onLine && !hasNetworkFailure;
}

function getServerSnapshot() {
  return true;
}

export function useOnlineStatus() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setOnlineStatus(online: boolean) {
  if (hasNetworkFailure === !online) return;
  hasNetworkFailure = !online;
  notifySubscribers();
}
