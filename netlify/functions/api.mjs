// Pandilla Unwrapped 2026 — backend de votación (Netlify Functions + Netlify Blobs)
import { getStore } from "@netlify/blobs";

const PIN = () => process.env.HOST_PIN || "pandilla2026";
const GRACE_MS = 1500; // margen para respuestas que llegan justo al final
const ID_RE = /^[a-zA-Z0-9_-]{6,48}$/;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const clean = (s, max = 40) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max);

export default async (req) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^.*\/api\/?/, "").replace(/\/$/, "");
  const store = getStore({ name: "pandilla-unwrapped-2026", consistency: "strong" });

  const getJSON = async (key, fallback) => (await store.get(key, { type: "json" })) ?? fallback;
  const listKeys = async (prefix) => (await store.list({ prefix })).blobs.map((b) => b.key);
  const getState = () => getJSON("state", { phase: "lobby", round: null, catId: null, seq: 0 });
  const getAwards = () => getJSON("awards", {});

  const players = async () => {
    const keys = await listKeys("players/");
    const out = await Promise.all(keys.map((k) => store.get(k, { type: "json" })));
    return out.filter(Boolean);
  };
  const answers = async (round) => {
    const keys = await listKeys(`answers/${round}/`);
    const out = await Promise.all(keys.map((k) => store.get(k, { type: "json" })));
    return out.filter(Boolean);
  };
  const totals = (awards) => {
    const t = {};
    for (const r of Object.values(awards)) for (const [pid, pts] of Object.entries(r.points || {})) t[pid] = (t[pid] || 0) + pts;
    return t;
  };
  const leaderboard = async (awards) => {
    const t = totals(awards);
    const ps = await players();
    return ps
      .map((p) => ({ id: p.id, name: p.name, points: t[p.id] || 0 }))
      .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  };
  const publicState = (st) => {
    const { correct, ...rest } = st; // nunca mandamos la respuesta antes del reveal
    return st.phase === "reveal" ? st : rest;
  };

  try {
    // ---------- PÚBLICO ----------
    if (req.method === "GET" && route === "state") {
      const st = await getState();
      const out = { now: Date.now(), state: publicState(st) };
      const pid = url.searchParams.get("pid");
      if (pid && ID_RE.test(pid)) {
        const me = await store.get(`players/${pid}`, { type: "json" });
        out.me = me ? { id: me.id, name: me.name } : null;
        if (me && st.round && st.kind === "tap") {
          const tp = await store.get(`taps/${st.round}/${pid}`, { type: "json" });
          out.myTap = tp ? tp.count : 0;
        }
        if (me && st.round) {
          const a = await store.get(`answers/${st.round}/${pid}`, { type: "json" });
          out.myAnswer = a ? { choice: a.choice, rank: a.rank } : null;
        }
        if (me && ["reveal", "leaderboard", "end"].includes(st.phase)) {
          const awards = await getAwards();
          const lb = await leaderboard(awards);
          const idx = lb.findIndex((x) => x.id === pid);
          out.myScore = { points: idx >= 0 ? lb[idx].points : 0, rank: idx + 1, of: lb.length };
          const r = st.round && awards[st.round];
          if (r) out.myRound = { points: r.points?.[pid] || 0 };
        }
      }
      if (url.searchParams.get("host") === PIN()) {
        const ps = await players();
        out.players = ps.sort((a, b) => a.joinedAt - b.joinedAt).map((p) => ({ id: p.id, name: p.name }));
        if (st.round && st.kind === "tap") {
          const keys = await listKeys(`taps/${st.round}/`);
          const ts = (await Promise.all(keys.map((k) => store.get(k, { type: "json" })))).filter(Boolean);
          const names = Object.fromEntries(ps.map((p) => [p.id, p.name]));
          out.tapTotal = ts.reduce((a, x) => a + x.count, 0);
          out.tapTop = ts.sort((a, b) => b.count - a.count || a.t - b.t).slice(0, 8).map((x) => ({ name: names[x.pid] || "?", count: x.count }));
          out.answerCount = ts.length;
        } else if (st.round) {
          const as = await answers(st.round);
          out.answerCount = as.length;
          const counts = {};
          for (const a of as) counts[a.choice] = (counts[a.choice] || 0) + 1;
          out.counts = counts;
        }
      }
      return json(out);
    }

    if (req.method === "POST" && route === "join") {
      const b = await req.json();
      const name = clean(b.name, 24);
      if (name.length < 2) return json({ ok: false, error: "Escribe tu nombre (mínimo 2 letras)" }, 400);
      let id = ID_RE.test(b.id || "") ? b.id : null;
      const ps = await players();
      const taken = ps.find((p) => p.name.toLowerCase() === name.toLowerCase() && p.id !== id);
      if (taken) return json({ ok: false, error: `"${name}" ya está registrado. Si eres tú desde otro cel, pídele a Hector que te libere.` }, 409);
      if (!id) id = crypto.randomUUID().replace(/-/g, "");
      const prev = await store.get(`players/${id}`, { type: "json" });
      const p = { id, name, joinedAt: prev?.joinedAt || Date.now() };
      await store.setJSON(`players/${id}`, p);
      return json({ ok: true, player: p });
    }

    if (req.method === "POST" && route === "answer") {
      const b = await req.json();
      if (!ID_RE.test(b.pid || "")) return json({ ok: false, error: "Jugador inválido" }, 400);
      const me = await store.get(`players/${b.pid}`, { type: "json" });
      if (!me) return json({ ok: false, error: "Regístrate primero" }, 403);
      const st = await getState();
      if (st.phase !== "open" || st.round !== b.round) return json({ ok: false, error: "La votación está cerrada" }, 409);
      if (Date.now() > st.endsAt + GRACE_MS) return json({ ok: false, error: "Se acabó el tiempo ⏰" }, 409);
      if (!(st.options || []).some((o) => o.id === b.choice)) return json({ ok: false, error: "Opción inválida" }, 400);
      const key = `answers/${st.round}/${b.pid}`;
      const prev = await store.get(key, { type: "json" });
      if (prev) return json({ ok: true, answer: prev, locked: true });
      const rank = (await listKeys(`answers/${st.round}/`)).length + 1;
      const a = { pid: b.pid, choice: b.choice, t: Date.now(), rank };
      await store.setJSON(key, a);
      return json({ ok: true, answer: a });
    }

    if (req.method === "POST" && route === "tap") {
      const b = await req.json();
      if (!ID_RE.test(b.pid || "")) return json({ ok: false, error: "Jugador inválido" }, 400);
      const st = await getState();
      if (st.kind !== "tap" || st.phase !== "open" || st.round !== b.round) return json({ ok: false, error: "No hay carrera activa" }, 409);
      const t = Date.now();
      if (t > st.endsAt + GRACE_MS || t < (st.startsAt || 0) - 800) return json({ ok: false, error: "Fuera de tiempo" }, 409);
      const count = Math.max(0, Math.min(250, Math.floor(Number(b.count) || 0)));
      const key = `taps/${st.round}/${b.pid}`;
      const prev = await store.get(key, { type: "json" });
      if (!prev || count > prev.count) await store.setJSON(key, { pid: b.pid, count, t });
      return json({ ok: true, count: Math.max(count, prev?.count || 0) });
    }

    // ---------- HOST ----------
    if (req.method === "POST" && route === "host") {
      const b = await req.json();
      if (b.pin !== PIN()) return json({ ok: false, error: "PIN incorrecto" }, 401);
      const st = await getState();
      const seq = (st.seq || 0) + 1;

      if (b.action === "ping") return json({ ok: true });

      if (b.action === "set") {
        // Fases sin votación: lobby, intro, leaderboard, end, closed, special
        const next = {
          ...st,
          seq,
          phase: clean(b.phase, 20),
          catId: b.catId ?? st.catId,
          title: clean(b.title ?? st.title, 80),
          subtitle: clean(b.subtitle ?? "", 140),
          kind: b.kind ?? st.kind,
        };
        if (b.round !== undefined) next.round = b.round;
        await store.setJSON("state", next);
        return json({ ok: true, state: next });
      }

      if (b.action === "open") {
        const seconds = Math.max(5, Math.min(180, Number(b.seconds) || 20));
        const round = clean(b.round || `${b.catId}-${Date.now()}`, 60);
        if (b.fresh) {
          for (const k of await listKeys(`answers/${round}/`)) await store.delete(k);
        }
        const options = (b.options || []).slice(0, 12).map((o) => ({ id: clean(o.id, 30), label: clean(o.label, 60), sub: clean(o.sub, 120), photo: /^people\/[a-z0-9_-]+\.webp$/.test(o.photo || "") ? o.photo : "" }));
        const delay = Math.max(0, Math.min(6000, Number(b.delay) || 0));
        const startsAt = Date.now() + delay;
        if (b.fresh) for (const k of await listKeys(`taps/${round}/`)) await store.delete(k);
        const next = {
          seq, phase: "open", round, catId: b.catId, title: clean(b.title, 80), subtitle: clean(b.subtitle, 140),
          kind: ["vote", "tap"].includes(b.kind) ? b.kind : "guess", mode: clean(b.mode || "botones", 20), options,
          openedAt: Date.now(), startsAt, endsAt: startsAt + seconds * 1000, seconds,
        };
        await store.setJSON("state", next);
        return json({ ok: true, state: next });
      }

      if (b.action === "extend") {
        const add = Math.max(5, Math.min(60, Number(b.seconds) || 15));
        const next = { ...st, seq, phase: "open", endsAt: Math.max(Date.now(), st.endsAt || 0) + add * 1000 };
        await store.setJSON("state", next);
        return json({ ok: true, state: next });
      }

      if (b.action === "close") {
        const next = { ...st, seq, phase: "closed", endsAt: Math.min(st.endsAt || Date.now(), Date.now()) };
        await store.setJSON("state", next);
        return json({ ok: true, state: next });
      }

      if (b.action === "reveal" && b.kind === "tap") {
        const round = clean(b.round || st.round || "", 60);
        const keys = await listKeys(`taps/${round}/`);
        const ts = (await Promise.all(keys.map((k) => store.get(k, { type: "json" })))).filter(Boolean).sort((a, c) => c.count - a.count || a.t - c.t);
        const ps = await players();
        const names = Object.fromEntries(ps.map((p) => [p.id, p.name]));
        const pts = Array.isArray(b.points) ? b.points.slice(0, 5).map((x) => Math.max(0, Math.min(50, Number(x) || 0))) : [13, 12, 11];
        const points = {};
        ts.filter((x) => x.count > 0).slice(0, pts.length).forEach((x, i) => (points[x.pid] = pts[i]));
        const awards = await getAwards();
        awards[round] = { catId: b.catId || "bonus", points };
        await store.setJSON("awards", awards);
        const results = ts.slice(0, 10).map((x, i) => ({ name: names[x.pid] || "?", count: x.count, pts: points[x.pid] || 0 }));
        const next = { ...st, seq, phase: "reveal", round, catId: b.catId || "bonus", kind: "tap", title: clean(b.title ?? st.title, 80), results, total: ts.length, correct: null };
        await store.setJSON("state", next);
        return json({ ok: true, state: next });
      }

      if (b.action === "reveal") {
        // el host manda la ronda, para que funcione aunque haya navegado hacia atrás
        if (b.round) {
          st.round = clean(b.round, 60);
          st.catId = b.catId ?? st.catId;
          st.kind = b.kind === "vote" ? "vote" : "guess";
          st.title = clean(b.title ?? st.title, 80);
          if (Array.isArray(b.options)) st.options = b.options.slice(0, 12).map((o) => ({ id: clean(o.id, 30), label: clean(o.label, 60), sub: clean(o.sub, 120), photo: /^people\/[a-z0-9_-]+\.webp$/.test(o.photo || "") ? o.photo : "" }));
        }
        if (!st.round) return json({ ok: false, error: "No hay ronda" }, 409);
        const as = (await answers(st.round)).sort((x, y) => x.t - y.t);
        const counts = {};
        for (const a of as) counts[a.choice] = (counts[a.choice] || 0) + 1;
        let correct = b.correct ?? null;
        if (st.kind === "vote" && !correct) {
          correct = Object.entries(counts).sort((x, y) => y[1] - x[1])[0]?.[0] ?? null;
        }
        const awards = await getAwards();
        const ps = await players();
        const names = Object.fromEntries(ps.map((p) => [p.id, p.name]));
        let fastest = [];
        if (st.kind === "guess") {
          const points = {};
          const right = as.filter((a) => a.choice === correct);
          right.forEach((a) => (points[a.pid] = 10));
          [3, 2, 1].forEach((bonus, i) => { if (right[i]) points[right[i].pid] += bonus; });
          fastest = right.slice(0, 3).map((a, i) => ({ name: names[a.pid] || "?", bonus: [3, 2, 1][i] }));
          awards[st.round] = { catId: st.catId, points };
        }
        await store.setJSON("awards", awards);
        const rightCount = as.filter((a) => a.choice === correct).length;
        const next = { ...st, seq, phase: "reveal", correct, counts, total: as.length, rightCount, fastest };
        await store.setJSON("state", next);
        return json({ ok: true, state: next, leaderboard: await leaderboard(awards) });
      }

      if (b.action === "leaderboard") {
        const awards = await getAwards();
        const lb = await leaderboard(awards);
        // posiciones antes de esta ronda, para animar subidas y bajadas
        const prevAwards = { ...awards };
        if (b.round && prevAwards[b.round]) delete prevAwards[b.round];
        const prev = await leaderboard(prevAwards);
        const prevRank = Object.fromEntries(prev.map((p, i) => [p.id, i + 1]));
        const delta = (b.round && awards[b.round]?.points) || {};
        const hadPrev = prev.some((p) => p.points > 0);
        return json({ ok: true, hadPrev, leaderboard: lb.map((p, i) => ({ ...p, rank: i + 1, prevRank: prevRank[p.id] || i + 1, delta: delta[p.id] || 0 })) });
      }

      if (b.action === "kick") {
        if (ID_RE.test(b.pid || "")) await store.delete(`players/${b.pid}`);
        return json({ ok: true });
      }

      if (b.action === "reset") {
        const prefixes = ["answers/", "taps/"];
        if (b.players) prefixes.push("players/");
        for (const p of prefixes) for (const k of await listKeys(p)) await store.delete(k);
        await store.setJSON("awards", {});
        await store.setJSON("state", { phase: "lobby", round: null, catId: null, seq });
        return json({ ok: true });
      }

      return json({ ok: false, error: "Acción desconocida" }, 400);
    }

    return json({ ok: false, error: "No encontrado" }, 404);
  } catch (e) {
    return json({ ok: false, error: String(e?.message || e) }, 500);
  }
};

export const config = { path: "/api/*" };
