const preloads: Array<() => Promise<unknown>> = [];

/** Science tools register their loaders here when ScienceStudy is imported. */
export function registerToolPreload(load: () => Promise<unknown>): void {
  preloads.push(load);
}

/** Loads every area's tools ahead of time (tests, or a later idle prefetch). */
export function preloadScienceTools(): Promise<unknown> {
  return Promise.all(preloads.map((run) => run()));
}
