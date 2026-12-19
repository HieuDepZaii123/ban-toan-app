import type { ReactNode } from "react";
export function Graphic({ art, caption }: {art: ReactNode; caption: string}) {
  return <svg viewBox="0 0 320 156" width={320} height={156} xmlns="http://www.w3.org/2000/svg"
    fontFamily="Arial, sans-serif" role="img" aria-label={caption}>{art}</svg>;
}
