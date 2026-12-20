type Chunk = {
  fileName: string;
  facadeModuleId: string | null;
  isEntry: boolean;
  imports: readonly string[];
  dynamicImports: readonly string[];
};

// Only defer dynamic entry points. A dependency also used by a lesson must stay offline.
function onDemand(chunk: Chunk | undefined): boolean {
  const id = chunk?.facadeModuleId?.replaceAll("\\", "/") ?? "";
  return /\/node_modules\/(?:mermaid|pdf-lib)\/|\/src\/docs\/pdf\.ts$|\/src\/simulations\/space\/scene\.ts$/.test(id);
}

export function optionalAssets(chunks: Chunk[]): Set<string> {
  const byFile = new Map(chunks.map((chunk) => [chunk.fileName, chunk]));
  const required = new Set(chunks.filter((chunk) => chunk.isEntry).map((chunk) => chunk.fileName));
  const optional = new Set<string>();
  // Iterating a Set also visits newly added items, once each even for circular imports.
  for (const name of required) {
    const chunk = byFile.get(name);
    if (!chunk) continue;
    for (const dep of chunk.imports) required.add(dep);
    for (const dep of chunk.dynamicImports) {
      if (onDemand(byFile.get(dep))) optional.add(dep);
      else required.add(dep);
    }
  }
  for (const name of optional) {
    const chunk = byFile.get(name);
    if (!chunk) continue;
    for (const dep of [...chunk.imports, ...chunk.dynamicImports]) optional.add(dep);
  }
  for (const name of required) optional.delete(name);
  return optional;
}
