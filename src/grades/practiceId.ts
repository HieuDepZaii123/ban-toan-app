// Keep the two practice modes separate in storage, but preserve the generator's ID for topics and shuffling.
const generatedUpper = /^l(?:10|11|12)-.+-\d+$/;

export function quickId(id: string): string {
  return generatedUpper.test(id) ? `quick-${id}` : id;
}

export function originalPracticeId(id: string): string {
  if (!id.startsWith("quick-")) return id;
  const original = id.slice("quick-".length);
  return generatedUpper.test(original) ? original : id;
}
