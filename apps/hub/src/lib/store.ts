// Opslag en inloggen. Twee varianten met dezelfde vorm:
// - Supabase: als VITE_SUPABASE_URL en VITE_SUPABASE_ANON_KEY gezet zijn. Echte login met e-mailcode.
// - Demo: alles in de browser (localStorage). Elke code van 6 cijfers werkt.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Checkin, Data, Profiel, TaakStatus, Voortgang } from "./types";

export interface Store {
  demo: boolean;
  /** E-mailadres van de ingelogde gebruiker, of null. */
  sessie(): Promise<string | null>;
  /** Stuurt een mail met een code van 6 cijfers en een inloglink. */
  stuurCode(email: string): Promise<void>;
  checkCode(email: string, code: string): Promise<void>;
  uitloggen(): Promise<void>;
  laad(): Promise<Data | null>;
  bewaarProfiel(p: Profiel): Promise<void>;
  bewaarTaken(wijzigingen: Record<string, TaakStatus | null>): Promise<void>;
  bewaarCheckin(c: Checkin): Promise<void>;
  verwijderAlles(): Promise<void>;
}

// ---------------- Demo ----------------

const K = "zzpk-demo";
type DemoDb = { email: string | null; data: Data | null };
const lees = (): DemoDb => {
  try {
    return JSON.parse(localStorage.getItem(K) || "") as DemoDb;
  } catch {
    return { email: null, data: null };
  }
};
const schrijf = (db: DemoDb) => localStorage.setItem(K, JSON.stringify(db));

const demoStore: Store = {
  demo: true,
  async sessie() {
    return lees().email;
  },
  async stuurCode() {
    await new Promise((r) => setTimeout(r, 400));
  },
  async checkCode(email, code) {
    if (!/^\d{6}$/.test(code)) throw new Error("Vul de 6 cijfers uit de mail in.");
    const db = lees();
    // Ander e-mailadres dan de vorige demo-gebruiker: begin schoon.
    schrijf({ email, data: db.data && db.data.profiel.email === email ? db.data : null });
  },
  async uitloggen() {
    schrijf({ ...lees(), email: null });
  },
  async laad() {
    const db = lees();
    return db.email && db.data?.profiel.email === db.email ? db.data : null;
  },
  async bewaarProfiel(p) {
    const db = lees();
    schrijf({ ...db, data: { profiel: p, voortgang: db.data?.voortgang ?? {}, checkins: db.data?.checkins ?? [] } });
  },
  async bewaarTaken(w) {
    const db = lees();
    if (!db.data) return;
    const v: Voortgang = { ...db.data.voortgang };
    for (const [id, s] of Object.entries(w)) {
      if (s) v[id] = s;
      else delete v[id];
    }
    schrijf({ ...db, data: { ...db.data, voortgang: v } });
  },
  async bewaarCheckin(c) {
    const db = lees();
    if (!db.data) return;
    const rest = db.data.checkins.filter((x) => x.week !== c.week);
    schrijf({ ...db, data: { ...db.data, checkins: [...rest, c] } });
  },
  async verwijderAlles() {
    localStorage.removeItem(K);
  },
};

// ---------------- Supabase ----------------

function supabaseStore(sb: SupabaseClient): Store {
  const uid = async () => {
    const { data } = await sb.auth.getUser();
    if (!data.user) throw new Error("Je bent uitgelogd. Log opnieuw in.");
    return data.user.id;
  };
  const ok = <T,>(r: { error: { message: string } | null; data?: unknown }) => {
    if (r.error) throw new Error(r.error.message);
    return r.data as T;
  };
  return {
    demo: false,
    async sessie() {
      const { data } = await sb.auth.getSession();
      return data.session?.user.email ?? null;
    },
    async stuurCode(email) {
      ok(await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: location.origin + location.pathname } }));
    },
    async checkCode(email, code) {
      ok(await sb.auth.verifyOtp({ email, token: code, type: "email" }));
    },
    async uitloggen() {
      await sb.auth.signOut();
    },
    async laad() {
      const id = await uid();
      const p = ok<{ profiel: Profiel } | null>(await sb.from("profiles").select("profiel").eq("id", id).maybeSingle());
      if (!p) return null;
      const t = ok<{ task_id: string; klaar: boolean; door: TaakStatus["door"]; datum: string }[]>(
        await sb.from("task_progress").select("task_id, klaar, door, datum").eq("user_id", id),
      );
      const c = ok<{ checkin: Checkin }[]>(await sb.from("checkins").select("checkin").eq("user_id", id));
      const voortgang: Voortgang = {};
      for (const r of t) voortgang[r.task_id] = { klaar: r.klaar, door: r.door, datum: r.datum };
      return { profiel: p.profiel, voortgang, checkins: c.map((r) => r.checkin) };
    },
    async bewaarProfiel(p) {
      const id = await uid();
      ok(await sb.from("profiles").upsert({ id, profiel: p, startweek: p.startweek, startdatum: p.startdatum }));
    },
    async bewaarTaken(w) {
      const id = await uid();
      const zet = Object.entries(w).filter(([, s]) => s) as [string, TaakStatus][];
      const weg = Object.entries(w).filter(([, s]) => !s).map(([k]) => k);
      if (zet.length) ok(await sb.from("task_progress").upsert(zet.map(([task_id, s]) => ({ user_id: id, task_id, ...s }))));
      if (weg.length) ok(await sb.from("task_progress").delete().eq("user_id", id).in("task_id", weg));
    },
    async bewaarCheckin(c) {
      const id = await uid();
      ok(await sb.from("checkins").upsert({ user_id: id, week: c.week, checkin: c }));
    },
    async verwijderAlles() {
      // De database-functie verwijdert profiel, voortgang, check-ins en het account zelf.
      ok(await sb.rpc("verwijder_mijn_account"));
      await sb.auth.signOut();
    },
  };
}

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const store: Store = url && key ? supabaseStore(createClient(url, key)) : demoStore;
