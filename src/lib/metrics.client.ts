// Mise à jour LIVE des métriques via l'API publique Koios, côté client.
// Si le navigateur bloque la requête (CORS selon les instances) ou réseau coupé,
// on conserve les valeurs rendues au build (progressive enhancement).
// Si aucune donnée n'est disponible du tout -> état "données indisponibles".
import { POOL, KOIOS } from "@/data/pool";

type PoolInfo = {
  live_stake: string;
  live_delegators: number;
  margin: number;
  fixed_cost: string;
  block_count: number;
  live_saturation: number;
};

type Metrics = {
  liveStake: number;
  delegators: number;
  margin: number;
  fixedCost: number;
  blocks: number;
  lastBlockEpoch: number | null;
  lastBlockHash: string | null;
  lastBlockTime: number | null;
  epoch: number;
  saturation: number;
};

const CACHE_KEY = "wildr-metrics-v1";
const TTL = 10 * 60 * 1000;

async function fetchMetrics(): Promise<Metrics> {
  const cached = sessionStorage.getItem(CACHE_KEY);
  if (cached) {
    try {
      const c = JSON.parse(cached) as { ts: number; data: Metrics };
      if (Date.now() - c.ts < TTL) return c.data;
    } catch {
      /* ignore */
    }
  }
  const [infoR, tipR, blocksR] = await Promise.all([
    fetch(`${KOIOS}/pool_info`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _pool_bech32_ids: [POOL.bech32] }),
    }),
    fetch(`${KOIOS}/tip`),
    fetch(
      `${KOIOS}/pool_blocks?_pool_bech32=${POOL.bech32}&order=epoch_no.desc&limit=1`,
    ),
  ]);
  if (!infoR.ok || !tipR.ok) throw new Error("koios");
  const info = (await infoR.json()) as PoolInfo[];
  const tip = (await tipR.json()) as { epoch_no: number }[];
  const blocks = blocksR.ok
    ? ((await blocksR.json()) as { epoch_no: number; block_hash: string; block_time: number }[])
    : [];
  if (!info?.[0] || !tip?.[0]) throw new Error("empty");
  const data: Metrics = {
    liveStake: Number(info[0].live_stake) / 1e6,
    delegators: info[0].live_delegators,
    margin: info[0].margin * 100,
    fixedCost: Number(info[0].fixed_cost) / 1e6,
    blocks: info[0].block_count,
    lastBlockEpoch: blocks[0]?.epoch_no ?? null,
    lastBlockHash: blocks[0]?.block_hash ?? null,
    lastBlockTime: blocks[0]?.block_time ?? null,
    epoch: tip[0].epoch_no,
    saturation: info[0].live_saturation,
  };
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    /* ignore */
  }
  return data;
}

function fmt(lang: string, v: number, digits = 0) {
  return new Intl.NumberFormat(lang, { maximumFractionDigits: digits }).format(v);
}

function render(m: Metrics, lang: string) {
  const set = (key: string, text: string) => {
    document
      .querySelectorAll<HTMLElement>(`[data-metric="${key}"]`)
      .forEach((el) => {
        el.textContent = text;
        el.classList.remove("skeleton");
      });
  };
  set("liveStake", fmt(lang, m.liveStake));
  set("delegators", fmt(lang, m.delegators));
  set("margin", `${fmt(lang, m.margin, m.margin % 1 ? 2 : 0)} %`);
  set("fixedCost", fmt(lang, m.fixedCost));
  set("blocks", fmt(lang, m.blocks));
  const ago = Math.max(0, m.epoch - (m.lastBlockEpoch ?? m.epoch));
  set(
    "lastBlock",
    m.lastBlockEpoch === null
      ? "—"
      : `${fmt(lang, m.lastBlockEpoch)} (${lang.startsWith("fr") ? `il y a ${ago} epoch${ago > 1 ? "s" : ""}` : `${ago} epoch${ago > 1 ? "s" : ""} ago`})`,
  );
  set("epoch", fmt(lang, m.epoch));
  set("saturation", `${fmt(lang, m.saturation, 2)} %`);
  // carte "dernier bloc produit"
  set(
    "lastBlockDate",
    m.lastBlockTime
      ? new Date(m.lastBlockTime * 1000).toLocaleDateString(
          lang.startsWith("fr") ? "fr-FR" : "en-GB",
          { day: "numeric", month: "short", year: "numeric" },
        )
      : "—",
  );
  set(
    "lastBlockAgo",
    m.lastBlockEpoch === null
      ? "—"
      : lang.startsWith("fr")
        ? `epoch ${fmt(lang, m.lastBlockEpoch)} · il y a ${ago} epoch${ago > 1 ? "s" : ""} (~${ago * 5} jours)`
        : `epoch ${fmt(lang, m.lastBlockEpoch)} · ${ago} epoch${ago > 1 ? "s" : ""} ago (~${ago * 5} days)`,
  );
  // les liens "dernier bloc" pointent vers la page pool de pool.pm (stable, pas de 404)
  document
    .querySelectorAll<HTMLAnchorElement>("[data-metric-link='block'], [data-metric-link='blockCard']")
    .forEach((a) => {
      a.href = `https://pool.pm/${POOL.bech32}`;
      a.classList.remove("skeleton");
    });
  const note = document.querySelector<HTMLElement>("[data-metrics-note]");
  if (note && note.dataset.liveLabel) note.textContent = note.dataset.liveLabel;
}

function showUnavailable() {
  document.querySelectorAll<HTMLElement>("[data-metric]").forEach((el) => {
    el.classList.remove("skeleton");
    el.textContent = "—";
  });
  const box = document.querySelector<HTMLElement>("[data-metrics-unavailable]");
  if (box) box.hidden = false;
}

async function init() {
  const root = document.querySelector<HTMLElement>("[data-metrics]");
  if (!root) return;
  const lang = document.documentElement.lang || "fr";
  const hasServerData = root.dataset.hasServerData === "1";
  try {
    render(await fetchMetrics(), lang);
  } catch {
    if (!hasServerData) showUnavailable();
    // sinon : on garde les valeurs du build, rien à faire
  }
}

init();
