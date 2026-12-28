"use client";

import { useSyncExternalStore } from "react";

const SAVED = "defensestack-saved-tools";
const COMPARE = "defensestack-compare";
const ALERTS = "defensestack-alert-cats";

const listeners = new Set<() => void>();
let savedCache: string[] | null = null;
let compareCache: string[] | null = null;
let alertCache: string[] | null = null;

function read(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function write(key: string, value: string[]) {
  window.localStorage.setItem(key, JSON.stringify(value));
  savedCache = null;
  compareCache = null;
  alertCache = null;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = () => {
    savedCache = null;
    compareCache = null;
    alertCache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function savedSnapshot() {
  if (savedCache === null) savedCache = read(SAVED);
  return savedCache;
}

function compareSnapshot() {
  if (compareCache === null) compareCache = read(COMPARE);
  return compareCache;
}

function alertSnapshot() {
  if (alertCache === null) alertCache = read(ALERTS);
  return alertCache;
}

const empty: string[] = [];

export function useSavedTools() {
  return useSyncExternalStore(subscribe, savedSnapshot, () => empty);
}

export function useCompareTools() {
  return useSyncExternalStore(subscribe, compareSnapshot, () => empty);
}

export function useAlertCategories() {
  return useSyncExternalStore(subscribe, alertSnapshot, () => empty);
}

export function toggleSaved(slug: string) {
  const current = savedSnapshot();
  write(SAVED, current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);
}

export function toggleCompare(slug: string): string | null {
  const current = compareSnapshot();
  if (current.includes(slug)) {
    write(COMPARE, current.filter((item) => item !== slug));
    return null;
  }
  if (current.length >= 4) return "Compare holds up to 4 tools.";
  write(COMPARE, [...current, slug]);
  return null;
}

export function clearCompare() {
  write(COMPARE, []);
}

export function toggleAlert(category: string) {
  const current = alertSnapshot();
  write(ALERTS, current.includes(category) ? current.filter((item) => item !== category) : [...current, category]);
}
