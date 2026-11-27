export const POOL = {
  name: "WILDR Staking Pool",
  ticker: "WILDR",
  tagline: "Let's Get Wild Again",
  bech32: "pool127jufnlxk4n6he84qjf8ppzmxs9sjnqlhulnuzsk0uc0whtl9sn",
  hex: "57a5c4cfe6b567abe4f5049270845b340b094c1fbf3f3e0a167f30f7",
  metaUrl: "https://getwildr.github.io/meta/meta.json",
  metaHash: "3aaa38a8293e17d08bb806eb697bd4c74d84e5ee3c56db7e83eb4debcb210623",
} as const;

export const KOIOS = "https://api.koios.rest/api/v1";

export const EXPLORERS = {
  cardanoscan: `https://cardanoscan.io/pool/${POOL.hex}`,
  cexplorer: `https://cexplorer.io/pool/${POOL.bech32}`,
  adapools: `https://adapools.org/pool/${POOL.hex}`,
  koios: `https://koios.rest/`,
  // DRep Eternl auquel le compte de récompenses du pool a délégué son vote (vérifié on-chain via Koios)
  drep: "https://cardanoscan.io/drep/drep1y29h2q6cst2pvkl2sqqvf5ljcy36uv7pmy482xnczddzgqshus24w",
} as const;

export const ETERNL = "https://eternl.io";

export const RESOURCES = {
  guild: "https://cardano-community.github.io/guild-operators/",
} as const;

export const VERITREE = {
  impactHub: "https://impact.veritree.com/impact-hub/cardano",
  // fingerprint CIP-14 de l'actif arbre acheté par l'opérateur (preuve on-chain)
  proof: "https://pool.pm/asset1y0at2fjxp3n3e2cchhry0cy672z5dghty33xlt",
} as const;

export const cardanoscanBlock = (hash: string) => `https://cardanoscan.io/block/${hash}`;

export const SOCIALS = {
  telegram: "https://t.me/getwildr",
  bluesky: "https://bsky.app/profile/getwildr.bsky.social",
  x: "https://x.com/wildr_pool",
  github: "https://github.com/getwildr",
} as const;

export const SITE = "https://getwildr.github.io";
