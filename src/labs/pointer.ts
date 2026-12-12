/** Canvas coordinates in CSS pixels; works with scrolled or offset containers. */
export function pointerPoint(event: {
  currentTarget: { getBoundingClientRect(): { left: number; top: number } };
  clientX: number;
  clientY: number;
}) {
  const rect = event.currentTarget.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}
