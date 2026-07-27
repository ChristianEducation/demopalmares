"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  ChefHat,
  LayoutDashboard,
  Menu,
  Settings2,
  Store,
  X,
} from "lucide-react";
import { DemoBadge, DemoNotice } from "@/components/brand";
import { casinos } from "@/data/demo-data";
import { isCasinoId } from "@/lib/palmares-domain";

function Sidebar({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const segments = pathname.split("/").filter(Boolean);
  const candidate = segments[1] ?? "";
  const casinoId = isCasinoId(candidate) ? candidate : null;
  const casino = casinos.find((item) => item.id === casinoId);
  const navItems = casinoId
    ? [
        { href: `/panel/${casinoId}`, label: "Operación", icon: LayoutDashboard },
        { href: `/panel/${casinoId}/cocina`, label: "Cocina", icon: ChefHat },
        { href: `/panel/${casinoId}/configuracion`, label: "Configuración", icon: Settings2 },
      ]
    : [];

  return (
    <div className="flex h-full flex-col bg-[var(--forest-dark)] p-4 text-[var(--paper)]">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-3 rounded-xl px-2 py-3 text-[var(--paper)] no-underline"
      >
        <span className="grid size-10 place-items-center rounded-lg bg-[var(--paper)] text-[var(--forest-dark)]">
          <Building2 size={20} />
        </span>
        <span>
          <strong className="display-font block text-xl font-semibold leading-none">Palmares</strong>
          <small className="mt-1 block text-[0.58rem] font-extrabold uppercase tracking-[0.17em] text-[var(--sage)]">
            Plataforma de casinos
          </small>
        </span>
      </Link>

      <div className="my-5 h-px bg-[color:var(--paper)]/12" />
      <Link
        href="/panel/casinos"
        onClick={onNavigate}
        className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-bold no-underline transition-colors ${
          pathname === "/panel/casinos"
            ? "bg-[var(--paper)] text-[var(--forest-dark)]"
            : "text-[color:var(--paper)]/76 hover:bg-[color:var(--paper)]/8 hover:text-[var(--paper)]"
        }`}
      >
        <Store size={19} /> Mis casinos
      </Link>

      {casino && (
        <>
          <div className="mb-2 mt-6 px-3">
            <p className="mb-1 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-[color:var(--paper)]/46">
              Casino seleccionado
            </p>
            <p className="mb-0 text-sm font-extrabold text-[var(--paper)]">{casino.name}</p>
          </div>
          <nav className="grid gap-1.5" aria-label={`Navegación de ${casino.name}`}>
            {navItems.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-bold no-underline transition-colors ${
                    active
                      ? "bg-[var(--paper)] text-[var(--forest-dark)]"
                      : "text-[color:var(--paper)]/72 hover:bg-[color:var(--paper)]/8 hover:text-[var(--paper)]"
                  }`}
                >
                  <Icon size={19} strokeWidth={active ? 2.3 : 1.9} /> {item.label}
                </Link>
              );
            })}
          </nav>
        </>
      )}

      <div className="mt-auto border-t border-[color:var(--paper)]/12 px-2 pt-4">
        <DemoNotice inverse />
      </div>
    </div>
  );
}

export function PanelShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => setDrawerOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <div className="min-h-dvh bg-[var(--cream)] lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        <Sidebar pathname={pathname} />
      </aside>
      <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between border-b border-[var(--line)] bg-[var(--cream)] px-4 sm:px-6 lg:hidden">
        <button
          type="button"
          className="btn-quiet -ml-3 px-3"
          onClick={() => setDrawerOpen(true)}
          aria-label="Abrir navegación"
        >
          <Menu size={22} />
        </button>
        <span className="display-font text-xl font-semibold">Palmares</span>
        <DemoBadge />
      </header>
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navegación">
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-[color:var(--ink)]/56"
            onClick={() => setDrawerOpen(false)}
            aria-label="Cerrar navegación"
          />
          <aside className="page-enter relative h-full w-[min(19rem,86vw)] shadow-2xl">
            <button
              type="button"
              className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl bg-[color:var(--paper)]/10 text-[var(--paper)]"
              onClick={() => setDrawerOpen(false)}
              aria-label="Cerrar navegación"
            >
              <X size={21} />
            </button>
            <Sidebar pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
          </aside>
        </div>
      )}
      <main
        id="contenido-principal"
        className="page-enter min-h-dvh px-4 py-7 sm:px-6 sm:py-9 xl:px-10 xl:py-10"
      >
        <div className="mx-auto max-w-[92rem]">{children}</div>
      </main>
    </div>
  );
}

