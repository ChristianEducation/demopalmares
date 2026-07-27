import { notFound } from "next/navigation";
import { OperationsDashboard } from "@/components/operations-dashboard";
import { isCasinoId } from "@/lib/palmares-domain";

export default async function CasinoOperationsPage({
  params,
}: {
  params: Promise<{ casinoId: string }>;
}) {
  const { casinoId } = await params;
  if (!isCasinoId(casinoId)) notFound();
  return <OperationsDashboard casinoId={casinoId} />;
}
