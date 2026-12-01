"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny asset-loading store shared by the preloader, the 3D scene and
 * any component that wants to wait for the intro to finish.
 *
 * Each task reports progress in [0, 1]. The preloader shows the mean
 * of all registered tasks and calls `markReady()` when it has played out.
 */

type Listener = () => void;

const tasks = new Map<string, number>();
const listeners = new Set<Listener>();
let ready = false;

function emit() {
  listeners.forEach((l) => l());
}

export const loader = {
  register(id: string) {
    if (!tasks.has(id)) {
      tasks.set(id, 0);
      emit();
    }
  },
  progress(id: string, value: number) {
    tasks.set(id, Math.max(tasks.get(id) ?? 0, Math.min(1, value)));
    emit();
  },
  done(id: string) {
    tasks.set(id, 1);
    emit();
  },
  total() {
    if (tasks.size === 0) return 0;
    let sum = 0;
    tasks.forEach((v) => (sum += v));
    return sum / tasks.size;
  },
  allDone() {
    for (const v of tasks.values()) if (v < 1) return false;
    return tasks.size > 0;
  },
  markReady() {
    if (ready) return;
    ready = true;
    emit();
    window.dispatchEvent(new Event("app:ready"));
  },
  isReady() {
    return ready;
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

/** True once the preloader has finished its exit animation. */
export function useAppReady() {
  return useSyncExternalStore(
    loader.subscribe,
    () => ready,
    () => false,
  );
}
