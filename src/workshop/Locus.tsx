import { useLang } from "../ui/useLang.ts";
import { LocusBoard } from "./LocusBoard.tsx";

export default function Locus() {
  return <LocusBoard lang={useLang()} />;
}
