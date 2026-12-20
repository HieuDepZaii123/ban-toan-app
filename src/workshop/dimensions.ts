// Shared slider bounds and validation for dimensions saved on this device.
export const dimension = { min: 0.5, max: 30, step: 0.5 } as const;
export const validDimension = (x: number) =>
  x >= dimension.min && x <= dimension.max && Number.isInteger(x / dimension.step);
