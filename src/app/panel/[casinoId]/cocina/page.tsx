import { notFound } from "next/navigation";
import { KitchenDashboard } from "@/components/kitchen-dashboard";
import { isCasinoId } from "@/lib/palmares-domain";

export default async function CasinoKitchenPage({
  params,
}: {
  params: Promise<{ casinoId: string }>;
}) {
  const { casinoId } = await params;
  if (!isCasinoId(casinoId)) notFound();
  return <KitchenDashboard casinoId={casinoId} />;
}
