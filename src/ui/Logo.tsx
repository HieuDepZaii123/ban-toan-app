/** The adjacent brand text supplies the accessible name. */
export function Logo({ size = 28 }: { size?: number }) {
  return <img className="bt-logo" src="/favicon.svg" width={size} height={size} alt="" aria-hidden="true" />;
}
