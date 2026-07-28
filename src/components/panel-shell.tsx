"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Building2, ChefHat, ChevronDown, LayoutDashboard, Menu, Settings2, Store, X } from "lucide-react";
import { DemoBadge, DemoNotice } from "@/components/brand";
import { casinos } from "@/data/demo-data";
import { isCasinoId } from "@/lib/palmares-domain";
import { useDemo } from "@/store/demo-store";
import type { CasinoId } from "@/types";

function Sidebar({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const router = useRouter();
  const { selectCasino } = useDemo();
  const candidate = pathname.split("/").filter(Boolean)[1] ?? "";
  const casinoId = isCasinoId(candidate) ? candidate : null;
  const casino = casinos.find((item) => item.id === casinoId);
  const items = casinoId ? [{ href: `/panel/${casinoId}`, label: "Resumen", icon: LayoutDashboard }, { href: `/panel/${casinoId}/cocina`, label: "Cocina", icon: ChefHat }, { href: `/panel/${casinoId}/configuracion`, label: "Configuración", icon: Settings2 }] : [];
  const changeCasino = (nextCasinoId: CasinoId) => { selectCasino(nextCasinoId); router.push(`/panel/${nextCasinoId}`); onNavigate?.(); };

  return <div className="flex h-full flex-col bg-[var(--forest-dark)] p-3 text-[var(--paper)]"><Link href="/" onClick={onNavigate} className="flex items-center gap-2 rounded-lg px-2 py-2 text-[var(--paper)] no-underline"><span className="grid size-8 place-items-center rounded-md bg-[var(--paper)] text-[var(--forest-dark)]"><Building2 size={16} /></span><span><strong className="block text-sm">PALMARES</strong><small className="block text-[.58rem] font-bold uppercase tracking-[.12em] text-[#b9cbe0]">Gestión de casinos</small></span></Link><div className="my-4 h-px bg-white/10" />{casino && <><label className="relative mx-1 mb-3 block"><span className="sr-only">Casino seleccionado</span><select aria-label="Casino seleccionado" className="min-h-10 w-full appearance-none rounded-md border border-white/20 bg-transparent px-2 pr-8 text-xs font-bold text-white outline-none transition-colors hover:bg-white/10 focus:border-[var(--terracotta)]" value={casinoId ?? ""} onChange={(event) => changeCasino(event.target.value as CasinoId)}>{casinos.map((item) => <option key={item.id} value={item.id} className="bg-[var(--forest-dark)] text-white">{item.name}</option>)}</select><ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#d6e2ee]" size={14} /></label><p className="px-2 text-[.62rem] font-bold uppercase tracking-[.1em] text-[#aebfd2]">Navegación</p><nav className="mt-1 grid gap-1" aria-label={`Navegación de ${casino.name}`}>{items.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={onNavigate} className={`flex min-h-10 items-center gap-2 rounded-md px-3 text-[.82rem] font-semibold no-underline ${pathname === href ? "bg-white text-[var(--forest-dark)]" : "text-[#d6e2ee] hover:bg-white/10 hover:text-white"}`}><Icon size={16} />{label}</Link>)}<Link href="/panel/casinos" onClick={onNavigate} className={`flex min-h-10 items-center gap-2 rounded-md px-3 text-[.82rem] font-semibold no-underline ${pathname === "/panel/casinos" ? "bg-white text-[var(--forest-dark)]" : "text-[#d6e2ee] hover:bg-white/10 hover:text-white"}`}><Store size={16} />Mis casinos</Link></nav><div className="mt-5 border-t border-white/10 pt-4"><p className="px-2 text-[.62rem] font-bold uppercase tracking-[.1em] text-[#aebfd2]">Más módulos</p><a href="#optional-modules" onClick={onNavigate} className="mt-1 flex min-h-9 items-center gap-2 rounded-md px-3 text-[.78rem] font-semibold text-[#d6e2ee] no-underline hover:bg-white/10"><BarChart3 size={15} />Pagos, reportes y más</a></div></>}<div className="mt-auto border-t border-white/10 px-2 pt-3"><DemoNotice inverse /></div></div>;
}

export function PanelShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => setDrawerOpen(false), [pathname]);
  useEffect(() => { document.body.style.overflow = drawerOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [drawerOpen]);
  return <div className="min-h-dvh bg-[var(--cream)] lg:pl-[14.5rem]"><aside className="fixed inset-y-0 left-0 z-30 hidden w-[14.5rem] lg:block"><Sidebar pathname={pathname} /></aside><header className="sticky top-0 z-20 flex min-h-14 items-center justify-between border-b border-[var(--line)] bg-[var(--paper)] px-4 lg:hidden"><button type="button" className="btn-quiet -ml-3 px-3" onClick={() => setDrawerOpen(true)} aria-label="Abrir navegación"><Menu size={20} /></button><span className="text-sm font-bold text-[var(--forest)]">PALMARES</span><DemoBadge /></header>{drawerOpen && <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navegación"><button type="button" className="absolute inset-0 cursor-default bg-[color:var(--ink)]/56" onClick={() => setDrawerOpen(false)} aria-label="Cerrar navegación" /><aside className="page-enter relative h-full w-[min(14.5rem,86vw)] shadow-2xl"><button type="button" className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-md bg-white/10 text-white" onClick={() => setDrawerOpen(false)} aria-label="Cerrar navegación"><X size={18} /></button><Sidebar pathname={pathname} onNavigate={() => setDrawerOpen(false)} /></aside></div>}<main id="contenido-principal" className="page-enter min-h-dvh px-4 py-5 sm:px-6 lg:px-7 lg:py-6"><div className="mx-auto max-w-[90rem]">{children}</div></main></div>;
}