import { BrownianLimitAnim, GeometricBrownianAnim, QuadraticVariationAnim } from "../stochasticAnim.tsx";

/** Hình của môn Giải tích ngẫu nhiên (đại học). */
export default function Parts() {
  return (
    <>
      <BrownianLimitAnim />
      <QuadraticVariationAnim />
      <GeometricBrownianAnim />
    </>
  );
}
