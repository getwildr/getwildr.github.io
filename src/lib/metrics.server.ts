// Lecture des métriques Koios au moment du BUILD (server-side, pas de CORS ici).
// Le client tente ensuite une mise à jour live (voir metrics.client.ts) ;
// si le navigateur bloque (CORS), les valeurs du build restent affichées.
import { POOL, KOIOS } from "@/data/pool";

export type PoolMetrics = {
  liveStake: number; // ADA
  delegators: number;
  margin: number; // %
  fixedCost: number; // ADA
  blocks: number;
  lastBlockEpoch: number | null;
  lastBlockHash: string | null;
  lastBlockTime: number | null; // unix s
  epoch: number;
  saturation: number; // %
  fetchedAt: string; // ISO
};

type PoolInfo = {
  live_stake: string;
  live_delegators: number;
  margin: number;
  fixed_cost: string;
  block_count: number;
  live_saturation: number;
};

export async function fetchPoolMetrics(): Promise<PoolMetrics | null> {
  try {
    const [infoR, tipR, blocksR] = await Promise.all([
      fetch(`${KOIOS}/pool_info`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ _pool_bech32_ids: [POOL.bech32] }),
        signal: AbortSignal.timeout(15000),
      }),
      fetch(`${KOIOS}/tip`, { signal: AbortSignal.timeout(15000) }),
      fetch(
        `${KOIOS}/pool_blocks?_pool_bech32=${POOL.bech32}&select=epoch_no,block_hash,block_time&order=epoch_no.desc&limit=1`,
        { signal: AbortSignal.timeout(15000) },
      ),
    ]);
    if (!infoR.ok || !tipR.ok) return null;
    const info = (await infoR.json()) as PoolInfo[];
    const tip = (await tipR.json()) as { epoch_no: number }[];
    const blocks = blocksR.ok
      ? ((await blocksR.json()) as { epoch_no: number; block_hash: string; block_time: number }[])
      : [];
    if (!info?.[0] || !tip?.[0]) return null;
    return {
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
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function formatMetrics(m: PoolMetrics, lang: string) {
  const nf = (v: number, digits = 0) =>
    new Intl.NumberFormat(lang, { maximumFractionDigits: digits }).format(v);
  const ago = Math.max(0, m.epoch - (m.lastBlockEpoch ?? m.epoch));
  const agoLabel = lang.startsWith("fr")
    ? `il y a ${ago} epoch${ago > 1 ? "s" : ""} (~${ago * 5} jours)`
    : `${ago} epoch${ago > 1 ? "s" : ""} ago (~${ago * 5} days)`;
  const dateLabel = m.lastBlockTime
    ? new Date(m.lastBlockTime * 1000).toLocaleDateString(
        lang === "fr" ? "fr-FR" : "en-GB",
        { day: "numeric", month: "short", year: "numeric" },
      )
    : "—";
  return {
    lastBlockDate: dateLabel,
    lastBlockAgo: agoLabel,
    liveStake: nf(m.liveStake),
    delegators: nf(m.delegators),
    margin: `${nf(m.margin, m.margin % 1 ? 2 : 0)} %`,
    fixedCost: nf(m.fixedCost),
    blocks: nf(m.blocks),
    lastBlock:
      m.lastBlockEpoch === null
        ? "—"
        : `${nf(m.lastBlockEpoch)} (${lang.startsWith("fr") ? `il y a ${Math.max(0, m.epoch - m.lastBlockEpoch)} epoch${m.epoch - m.lastBlockEpoch > 1 ? "s" : ""}` : `${Math.max(0, m.epoch - m.lastBlockEpoch)} epoch${m.epoch - m.lastBlockEpoch > 1 ? "s" : ""} ago`})`,
    epoch: nf(m.epoch),
    saturation: `${nf(m.saturation, 2)} %`,
  };
}
