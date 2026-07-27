import { notFound } from "next/navigation";
import { CasinoSettings } from "@/components/casino-settings";
import { isCasinoId } from "@/lib/palmares-domain";

export default async function CasinoSettingsPage({
  params,
}: {
  params: Promise<{ casinoId: string }>;
}) {
  const { casinoId } = await params;
  if (!isCasinoId(casinoId)) notFound();
  return <CasinoSettings casinoId={casinoId} />;
}
