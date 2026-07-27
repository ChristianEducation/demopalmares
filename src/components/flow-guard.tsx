import Link from "next/link";
import { ArrowLeft, UserRoundSearch } from "lucide-react";

export function FlowGuard({
  title = "Primero selecciona un estudiante",
  description = "Necesitamos el curso y estudiante antes de continuar con la reserva.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="surface mx-auto max-w-xl rounded-[1.5rem] p-7 text-center sm:p-10">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-[var(--forest-soft)] text-[var(--forest)]">
        <UserRoundSearch aria-hidden="true" />
      </span>
      <h1 className="display-font mt-5 text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mx-auto max-w-md text-[var(--muted)]">{description}</p>
      <Link href="/apoderado" className="btn-primary mt-4">
        <ArrowLeft size={18} aria-hidden="true" /> Elegir estudiante
      </Link>
    </div>
  );
}
