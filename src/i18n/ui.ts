export const languages = { fr: "Français", en: "English" } as const;
export type Lang = keyof typeof languages;

export const ui = {
  fr: {
    nav: {
      model: "Le modèle",
      yield: "Pourquoi 0 % ?",
      causes: "Les causes",
      infra: "Infrastructure",
      delegate: "Déléguer",
      faq: "FAQ",
      transparency: "Transparence",
      cta: "Déléguer",
      menu: "Menu",
    },
    hero: {
      eyebrow: "Stake pool Cardano · Ticker WILDR",
      h1: "Financez ce qui vous tient à cœur.",
      lead: "WILDR est un stake pool Cardano à marge 0 %. La part que l'opérateur aurait pu prélever sur les récompenses est destinée aux causes que vous choisissez. Vos ADA restent dans votre wallet : jamais bloqués, jamais confiés à personne.",
      ctaPrimary: "Comment déléguer ?",
      ctaGhost: "Données on-chain",
      badges: ["Marge 0 %", "Node 24/7", "Support FR · EN · ES · IT"],
    },
    metrics: {
      title: "Le pool en direct, depuis la blockchain",
      sub: "Chaque métrique ci-dessous est lue via l'API publique Koios : au moment du build du site, puis en direct au chargement de la page si votre navigateur l'autorise. Aucune valeur n'est écrite en dur dans le site.",
      fetchedAt: (epoch: number, date: string) => `Dernière lecture Koios : epoch ${epoch} · build du ${date}`,
      liveNote: "Mise à jour en direct depuis Koios ✓",
      labels: {
        liveStake: "Stake live",
        delegators: "Délégateurs",
        margin: "Marge opérateur",
        fixedCost: "Coût fixe / epoch",
        blocks: "Blocs produits (cumul)",
        lastBlock: "Dernier bloc (epoch)",
        epoch: "Epoch courant",
        saturation: "Saturation",
      },
      ada: "ADA",
      perEpoch: "/ epoch",
      epochsAgo: (n: number) => `il y a ${n} epoch${n > 1 ? "s" : ""}`,
      unavailable:
        "Données momentanément indisponibles. Consultez Cexplorer pour l'état réel du pool.",
      linkExplorer: "Voir sur Cexplorer",
      rosCardTitle: "Pourquoi le rendement affiche 0 % ?",
      rosCardText:
        "À notre niveau de stake, la loterie de slots produit statistiquement très peu de blocs. Explication complète dans la section dédiée.",
      rosCardCta: "Lire l'explication",
      saturationNote:
        "Très loin de la saturation : à ce stade, chaque ADA délégué compte pour la décentralisation du réseau.",
      lastBlockCardTitle: "Dernier bloc produit",
      lastBlockCardText:
        "Même à faible stake, la loterie peut frapper : voici le dernier bloc minté par WILDR, vérifiable on-chain.",
      lastBlockCardCta: "Voir le pool et ses blocs sur pool.pm",
    },
    model: {
      id: "model",
      eyebrow: "Le modèle",
      title: "Trois étapes, zéro surprise.",
      steps: [
        {
          title: "Vous déléguez",
          text: "Vos ADA restent dans votre wallet. La délégation ne bloque rien et ne transfère rien : elle peut être annulée ou changée à tout moment, gratuitement.",
        },
        {
          title: "La marge opérateur est à 0 %",
          text: "Aucun pourcentage n'est prélevé sur vos récompenses (moyenne du réseau : ~2 %). Le seul coût du pool est le coût fixe de 340 ADA par epoch, qui couvre le serveur, la bande passante et le monitoring 24/7.",
        },
        {
          title: "La part opérateur est reversée",
          text: "Engagement : lorsque le pool sera récompensé, la part qui aurait constitué la marge de l'opérateur sera dirigée vers des organisations choisies par les délégateurs. Le mécanisme est en cours de construction avec la communauté — aucun don n'a encore été effectué, et chaque don sera publié avec son hash de transaction sur la page Transparence.",
        },
      ],
      notPromisedTitle: "Ce que nous ne promettons pas",
      notPromised: [
        "Aucun rendement, aucun pourcentage, aucun « revenu passif garanti ».",
        "Les récompenses de staking ne sont jamais garanties par le protocole.",
        "À notre niveau de stake actuel, le pool produit statistiquement très peu de blocs : le rendement affiché est aujourd'hui de 0 %.",
        "Nous ne vous demanderons jamais votre phrase de récupération.",
      ],
    },
    yield: {
      id: "yield",
      eyebrow: "Transparence radicale",
      title: "Pourquoi le rendement affiche 0 % aujourd'hui ?",
      paragraphs: [
        "Sur Cardano, à chaque epoch (environ 5 jours), le protocole tire au sort environ 500 slots de production de blocs. La probabilité qu'un pool produise un bloc est pondérée par son stake actif : c'est la loterie du staking.",
        "Avec environ 19 000 ADA délégués sur ~21,5 milliards d'ADA actifs sur le réseau, la part de WILDR (sigma ≈ 0,0000009) donne statistiquement ~0,0004 bloc attendu par epoch — soit environ un bloc tous les 2 000 epochs ou plus. D'où de longues périodes sans aucun bloc, et un rendement (ROS) affiché de 0 %.",
        "Ce que cela signifie pour vous, concrètement : déléguer ne comporte aucun risque de perte en capital, vos ADA ne quittent jamais votre wallet, mais les récompenses ne sont jamais garanties. Il faut compter 2 epochs avant l'activation de la délégation, puis 2 epochs supplémentaires avant les premières récompenses.",
        "Le compromis assumé : déléguer à un petit pool indépendant renforce la décentralisation du réseau — moins de saturation, plus de nœuds utiles — au prix d'un rendement de court terme quasi nul. C'est un choix, pas une anomalie.",
      ],
      disclaimer:
        "Cette page est une explication technique. Elle ne constitue pas un conseil financier.",
    },
    causes: {
      id: "causes",
      eyebrow: "Les causes",
      title: "L'engagement WILDR",
      intro:
        "WILDR existe pour donner un sens au staking. La marge étant à 0 %, la part opérateur — lorsque le pool produira des récompenses — sera reversée à des organisations choisies par les délégateurs.",
      status:
        "État actuel : mécanisme en cours de construction avec la communauté ; aucun don effectué par le pool à ce jour. Chaque don sera publié avec son hash de transaction sur la page Transparence.",
      themesTitle: "Les thèmes retenus",
      proposeTitle: "Une organisation à proposer ?",
      proposeText:
        "Les délégateurs proposent et votent les bénéficiaires via notre canal Telegram. Chaque don effectué sera publié avec son hash de transaction.",
      proposeCta: "Proposer sur Telegram",
    },
    infra: {
      id: "infra",
      eyebrow: "Infrastructure",
      title: "Un pool petit, mais opéré proprement.",
      intro:
        "1 block producer + 1 relais mainnet en topologie P2P, un monitoring 24/7. Tout est vérifiable on-chain.",
      rows: [
        ["Block producer", "1 nœud, mainnet"],
        ["Relais", "1 relais + topologie P2P"],
        ["Monitoring", "24/7"],
        ["Hébergement", "Bare-metal, Toulouse, France"],
        ["Opérateur", "Solo, basé à Toulouse (FR)"],
        ["Clés", "Clés froides, sauvegardes hors ligne"],
        ["Gouvernance", "Vote DRep du compte de récompenses délégué à Eternl (eternl.io)"],
      ],
      verifyTitle: "Vérifiez par vous-même",
      toolsTitle: "Outils & communauté",
      toolsCexplorer: "Cexplorer — explorateur complet (paramètres, epochs, actifs)",
      toolsGuild: "Guild Operators — guides officiels des SPO (node, P2P, sécurité)",
      verifyLinks: [
        "Cexplorer — pool, relais, blocs",
        "Cexplorer — paramètres epoch par epoch",
        "pool.pm — pool & blocs mintés",
      ],
      drepLink: "Vote DRep du pool (Eternl) — Cexplorer",
      pledgeTitle: "Pledge",
      pledgeText:
        "6 000 ADA de pledge déclarés, et un live pledge réellement détenu par l'opérateur (lu en direct ci-dessus). Nous affichons les deux chiffres : le pledge déclaré sera aligné publiquement le moment venu.",
    },
    delegate: {
      id: "delegate",
      eyebrow: "Tutoriel",
      title: "Comment déléguer à WILDR ?",
      steps: [
        "Ouvrez un wallet compatible (Yoroi, Eternl, Lace ou Daedalus ; Ledger et Trezor sont supportés).",
        "Dans l'onglet Délégation / Staking, collez l'identifiant du pool ci-dessous (format bech32) ou cherchez le ticker WILDR.",
        "Validez : comptez 2 ADA de dépôt de délégation (remboursables si vous vous retirez du staking) plus ~1 ADA de frais de transaction.",
        "La délégation est active après 2 epochs ; les récompenses arrivent 2 epochs plus tard. Changer de pool ensuite est gratuit et immédiat — aucun « unbonding » sur Cardano.",
      ],
      poolIdLabel: "Pool ID (bech32) — cliquez pour copier",
      copy: "Copier",
      copied: "Copié ✓",
      recommendedEyebrow: "Recommandé",
      recommendedTitle: "Eternl (eternl.io)",
      recommendedText:
        "Le wallet que nous recommandons : open-source, web / mobile / extension navigateur, compatible Ledger et Trezor. C'est aussi le DRep auquel le compte de récompenses du pool a délégué son vote de gouvernance — vérifiable on-chain.",
      recommendedCta: "Ouvrir eternl.io",
      walletsTitle: "Wallets compatibles",
      warningTitle: "Anti-arnaque",
      warningText:
        "Nous ne vous demanderons JAMAIS votre phrase de récupération (seed phrase), vos clés privées, ni un « investissement » préalable. Personne de légitime ne le fera. En cas de doute, écrivez-nous sur Telegram avant toute action.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions fréquentes",
    },
    finalCta: {
      title: "Un pool à marge 0 %, opéré 24/7, vérifiable on-chain.",
      sub: "Vos ADA restent les vôtres. Le choix du pool, lui, peut servir quelque chose.",
      ctaPrimary: "Déléguer à WILDR",
      ctaGhost: "Voir la transparence",
    },
    transparency: {
      title: "Transparence",
      intro:
        "Tout ce qui touche au pool est vérifiable on-chain. Cette page centralise l'état du mécanisme de dons et les engagements de publication.",
      donationsTitle: "Dons (reverse donation)",
      donationsText:
        "État actuel : engagement, mécanisme en cours de construction avec la communauté. Aucun don n'a été effectué à ce jour. Lorsqu'il le sera, chaque don sera publié ici avec sa date, son montant, l'organisation bénéficiaire et le hash de la transaction, vérifiable sur un explorateur.",
      historyTitle: "Historique du pool",
      historyText:
        "Les paramètres du pool (marge, coût fixe, pledge, nombre de blocs) sont lisibles epoch par epoch via l'API Koios et sur Cexplorer. Rien n'est modifiable rétroactivement.",
      changelogTitle: "Changelog infrastructure",
      changelogText:
        "Les mises à jour majeures (version du nœud, changement de relais, incident) seront consignées ici, avec date et description.",
      metaTitle: "Métadonnées CIP-6",
      metaText: "Le meta.json du pool est servi depuis ce dépôt et enregistré on-chain. Hash actuel :",
      pledgeTitle: "Pledge",
      pledgeText:
        "6 000 ADA de pledge déclarés on-chain. Le live pledge (ADA réellement détenus par l'opérateur) est affiché en direct sur la page d'accueil. L'alignement du pledge déclaré est prévu, sans date fixe à ce stade.",
      veritreeTitle: "Soutien de l'opérateur à VERITREE",
      veritreeText:
        "L'opérateur de WILDR a personnellement soutenu le projet VERITREE (reforestation vérifiée on-chain sur Cardano) en achetant des tokens arbre : 1 ADA = 1 arbre planté, géolocalisé et suivi. Ce soutien relève de l'opérateur, pas du pool — le mécanisme de reverse donation voté par les délégateurs sera documenté ici dès son activation. Le détail vérifiable (montant, date, transaction) sera publié sur cette page.",
      veritreeLinkLabel: "VERITREE × Cardano — impact hub",
      veritreeProofLabel: "Preuve on-chain de l'actif arbre (fingerprint)",
      tftpTitle: "Team for the Planet",
      tftpText:
        "L'opérateur de WILDR est sociétaire (actionnaire) de Team for the Planet, entreprise à mission qui consacre 100 % de ses bénéfices à la lutte contre le dérèglement climatique. C'est un soutien personnel de l'opérateur, hors mécanisme de dons du pool (qui sera documenté ici dès son activation).",
      tftpLinkLabel: "teamfortheplanet.org",
    },
    legal: {
      title: "Mentions légales",
      editorTitle: "Éditeur",
      editorText:
        "WILDR Ops (pseudonyme), Toulouse, France. Contact : Telegram t.me/getwildr.",
      hostTitle: "Hébergement",
      hostText: "GitHub Pages — dépôt public github.com/getwildr/getwildr.github.io.",
      privacyTitle: "Confidentialité",
      privacyText:
        "Aucun cookie, aucun tracker, aucune solution d'analytics. Aucune donnée personnelle n'est collectée ni stockée. Les métriques affichées sont lues directement depuis l'API publique Koios, côté client.",
      disclaimerTitle: "Avertissement",
      disclaimerText:
        "Ce site présente un stake pool Cardano à titre informatif. Il ne constitue en aucun cas un conseil financier, juridique ou en investissement. Le staking comporte des risques : les récompenses ne sont jamais garanties et varient selon la production de blocs du pool et les paramètres du protocole. N'engagez que ce que vous pouvez vous permettre de voir immobilisé. WILDR n'est affilié ni à IOHK / Input Output, ni à Emurgo, ni à la Cardano Foundation.",
      metaTitle: "Métadonnées du pool (CIP-6)",
      metaText: "Ticker WILDR · meta.json servi depuis ce site · hash on-chain publié sur la page Transparence.",
    },
    footer: {
      poolId: "Pool ID",
      meta: "meta.json (CIP-6)",
      explorers: "Explorateurs",
      guild: "Guild Operators — guides SPO",
      socials: "Communauté",
      disclaimer:
        "Site informatif, sans conseil financier. WILDR n'est affilié ni à IOHK / Input Output, ni à Emurgo, ni à la Cardano Foundation.",
      sources: "Sources publiques sur GitHub",
      madeWith: "Site statique sans tracker — Astro + Tailwind.",
    },
    misc: {
      skip: "Aller au contenu",
      copy: "Copier",
      copied: "Copié ✓",
      langLabel: "Langue",
      backHome: "Retour à l'accueil",
      notFoundTitle: "Page introuvable",
      notFoundText: "Cette page n'existe pas (ou plus).",
    },
  },

  en: {
    nav: {
      model: "The model",
      yield: "Why 0%?",
      causes: "Causes",
      infra: "Infrastructure",
      delegate: "Delegate",
      faq: "FAQ",
      transparency: "Transparency",
      cta: "Delegate",
      menu: "Menu",
    },
    hero: {
      eyebrow: "Cardano stake pool · Ticker WILDR",
      h1: "Fund what matters to you.",
      lead: "WILDR is a zero-margin Cardano stake pool. The share the operator could have taken from rewards is earmarked for the causes you choose. Your ADA stays in your wallet: never locked, never handed to anyone.",
      ctaPrimary: "How to delegate?",
      ctaGhost: "On-chain data",
      badges: ["0% margin", "Node 24/7", "Support EN · FR · ES · IT"],
    },
    metrics: {
      title: "The pool, live from the blockchain",
      sub: "Every metric below is read from the public Koios API: at site build time, then live on page load if your browser allows it. No value is hardcoded in the site.",
      fetchedAt: (epoch: number, date: string) => `Last Koios read: epoch ${epoch} · built on ${date}`,
      liveNote: "Live update from Koios ✓",
      labels: {
        liveStake: "Live stake",
        delegators: "Delegators",
        margin: "Operator margin",
        fixedCost: "Fixed cost / epoch",
        blocks: "Blocks minted (lifetime)",
        lastBlock: "Last block (epoch)",
        epoch: "Current epoch",
        saturation: "Saturation",
      },
      ada: "ADA",
      perEpoch: "/ epoch",
      epochsAgo: (n: number) => `${n} epoch${n > 1 ? "s" : ""} ago`,
      unavailable:
        "Data temporarily unavailable. Check Cexplorer for the pool's real state.",
      linkExplorer: "View on Cexplorer",
      rosCardTitle: "Why does the yield show 0%?",
      rosCardText:
        "At our stake level, the slot lottery statistically produces very few blocks. Full explanation in the dedicated section below.",
      rosCardCta: "Read the explanation",
      saturationNote:
        "Far from saturation: at this stage, every delegated ADA counts toward network decentralization.",
      lastBlockCardTitle: "Last block minted",
      lastBlockCardText:
        "Even at low stake, the lottery can strike: here is the last block minted by WILDR, verifiable on-chain.",
      lastBlockCardCta: "See the pool and its blocks on pool.pm",
    },
    model: {
      id: "model",
      eyebrow: "The model",
      title: "Three steps, zero surprises.",
      steps: [
        {
          title: "You delegate",
          text: "Your ADA stays in your wallet. Delegation locks nothing and transfers nothing: it can be cancelled or changed at any time, free of charge.",
        },
        {
          title: "The operator margin is 0%",
          text: "No percentage is taken from your rewards (network average: ~2%). The pool's only cost is the 340 ADA fixed cost per epoch, covering the server, bandwidth and 24/7 monitoring.",
        },
        {
          title: "The operator share is donated",
          text: "Commitment: when the pool earns rewards, the share that would have been the operator's margin will go to organizations chosen by the delegators. The mechanism is being built with the community — no donation has been made yet, and every donation will be published with its transaction hash on the Transparency page.",
        },
      ],
      notPromisedTitle: "What we do not promise",
      notPromised: [
        "No yield, no percentage, no 'guaranteed passive income'.",
        "Staking rewards are never guaranteed by the protocol.",
        "At our current stake level, the pool statistically mints very few blocks: the displayed yield is currently 0%.",
        "We will never ask for your recovery phrase.",
      ],
    },
    yield: {
      id: "yield",
      eyebrow: "Radical transparency",
      title: "Why does the yield show 0% today?",
      paragraphs: [
        "On Cardano, every epoch (~5 days) the protocol draws about 500 block-production slots. The probability that a pool mints a block is weighted by its active stake: that is the staking lottery.",
        "With roughly 19,000 ADA delegated out of ~21.5 billion ADA active on the network, WILDR's share (sigma ≈ 0.0000009) statistically yields ~0.0004 expected blocks per epoch — about one block every 2,000+ epochs. Hence long stretches with zero blocks and a displayed ROS of 0%.",
        "What this means for you, concretely: delegating carries no risk of capital loss — your ADA never leaves your wallet — but rewards are never guaranteed. Expect 2 epochs for the delegation to activate, then 2 more epochs before the first rewards.",
        "The accepted trade-off: delegating to a small independent pool strengthens network decentralization — less saturation, more useful nodes — at the cost of near-zero short-term yield. It is a choice, not an anomaly.",
      ],
      disclaimer:
        "This page is a technical explanation. It is not financial advice.",
    },
    causes: {
      id: "causes",
      eyebrow: "Causes",
      title: "The WILDR commitment",
      intro:
        "WILDR exists to give staking a purpose. With a 0% margin, the operator share — when the pool earns rewards — will be donated to organizations chosen by the delegators.",
      status:
        "Current state: mechanism being built with the community; no donation made by the pool to date. Every donation will be published with its transaction hash on the Transparency page.",
      themesTitle: "Selected themes",
      proposeTitle: "An organization to suggest?",
      proposeText:
        "Delegators propose and vote on beneficiaries via our Telegram channel. Every donation made will be published with its transaction hash.",
      proposeCta: "Suggest on Telegram",
    },
    infra: {
      id: "infra",
      eyebrow: "Infrastructure",
      title: "A small pool, run properly.",
      intro:
        "1 block producer + 1 mainnet relay with P2P topology, 24/7 monitoring. Everything is verifiable on-chain.",
      rows: [
        ["Block producer", "1 node, mainnet"],
        ["Relay", "1 relay + P2P topology"],
        ["Monitoring", "24/7"],
        ["Hosting", "Bare-metal, Toulouse, France"],
        ["Operator", "Solo, based in Toulouse (FR)"],
        ["Keys", "Cold keys, offline backups"],
        ["Governance", "Reward account DRep vote delegated to Eternl (eternl.io)"],
      ],
      verifyTitle: "Verify it yourself",
      toolsTitle: "Tools & community",
      toolsCexplorer: "Cexplorer — full-featured explorer (parameters, epochs, assets)",
      toolsGuild: "Guild Operators — official SPO guides (node, P2P, security)",
      verifyLinks: [
        "Cexplorer — pool, relays, blocks",
        "Cexplorer — epoch-by-epoch parameters",
        "pool.pm — pool & minted blocks",
      ],
      drepLink: "Pool DRep vote (Eternl) — Cexplorer",
      pledgeTitle: "Pledge",
      pledgeText:
        "6,000 ADA declared pledge, and a live pledge actually held by the operator (read live on the homepage). We show both numbers: the declared pledge will be publicly aligned when the time comes.",
    },
    delegate: {
      id: "delegate",
      eyebrow: "Guide",
      title: "How to delegate to WILDR?",
      steps: [
        "Open a compatible wallet (Yoroi, Eternl, Lace or Daedalus; Ledger and Trezor are supported).",
        "In the Delegation / Staking tab, paste the pool ID below (bech32 format) or search for the WILDR ticker.",
        "Confirm: expect a 2 ADA delegation deposit (refundable if you unstake) plus ~1 ADA transaction fee.",
        "The delegation activates after 2 epochs; rewards arrive 2 epochs later. Switching pools afterwards is free and instant — there is no unbonding on Cardano.",
      ],
      poolIdLabel: "Pool ID (bech32) — click to copy",
      copy: "Copy",
      copied: "Copied ✓",
      recommendedEyebrow: "Recommended",
      recommendedTitle: "Eternl (eternl.io)",
      recommendedText:
        "The wallet we recommend: open-source, web / mobile / browser extension, Ledger and Trezor compatible. It is also the DRep the pool's reward account delegated its governance vote to — verifiable on-chain.",
      recommendedCta: "Open eternl.io",
      walletsTitle: "Compatible wallets",
      warningTitle: "Scam warning",
      warningText:
        "We will NEVER ask for your recovery (seed) phrase, your private keys, or any upfront 'investment'. No legitimate party ever will. If in doubt, message us on Telegram before doing anything.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
    },
    finalCta: {
      title: "A zero-margin pool, run 24/7, verifiable on-chain.",
      sub: "Your ADA stays yours. Your choice of pool can stand for something.",
      ctaPrimary: "Delegate to WILDR",
      ctaGhost: "See transparency",
    },
    transparency: {
      title: "Transparency",
      intro:
        "Everything about the pool is verifiable on-chain. This page centralizes the state of the donation mechanism and our publication commitments.",
      donationsTitle: "Donations (reverse donation)",
      donationsText:
        "Current state: a commitment, mechanism being built with the community. No donation has been made to date. When it is, each donation will be published here with its date, amount, recipient organization and transaction hash, verifiable on any explorer.",
      historyTitle: "Pool history",
      historyText:
        "Pool parameters (margin, fixed cost, pledge, block count) are readable epoch by epoch via the Koios API and on Cexplorer. Nothing can be changed retroactively.",
      changelogTitle: "Infrastructure changelog",
      changelogText:
        "Major updates (node version, relay changes, incidents) will be logged here, with date and description.",
      metaTitle: "CIP-6 metadata",
      metaText: "The pool's meta.json is served from this repository and registered on-chain. Current hash:",
      pledgeTitle: "Pledge",
      pledgeText:
        "6,000 ADA declared pledge on-chain. The live pledge (ADA actually held by the operator) is displayed live on the homepage. Aligning the declared pledge is planned, with no fixed date at this stage.",
      veritreeTitle: "Operator's support for VERITREE",
      veritreeText:
        "The WILDR operator personally supported the VERITREE project (on-chain verified reforestation on Cardano) by buying tree tokens: 1 ADA = 1 planted tree, geo-tagged and monitored. This is the operator's own contribution, not the pool's — the delegator-voted reverse donation mechanism will be documented here once active. The verifiable details (amount, date, transaction) will be published on this page.",
      veritreeLinkLabel: "VERITREE × Cardano — impact hub",
      veritreeProofLabel: "On-chain proof of the tree asset (fingerprint)",
      tftpTitle: "Team for the Planet",
      tftpText:
        "The WILDR operator is a shareholder (sociétaire) of Team for the Planet, a mission-driven company that dedicates 100% of its profits to fighting climate change. This is the operator's personal commitment, separate from the pool's donation mechanism (documented here once active).",
      tftpLinkLabel: "teamfortheplanet.org",
    },
    legal: {
      title: "Legal notice",
      editorTitle: "Publisher",
      editorText: "WILDR Ops (pseudonym), Toulouse, France. Contact: Telegram t.me/getwildr.",
      hostTitle: "Hosting",
      hostText: "GitHub Pages — public repository github.com/getwildr/getwildr.github.io.",
      privacyTitle: "Privacy",
      privacyText:
        "No cookies, no trackers, no analytics. No personal data is collected or stored. The metrics shown are fetched directly from the public Koios API, client-side.",
      disclaimerTitle: "Disclaimer",
      disclaimerText:
        "This site presents a Cardano stake pool for information only. It is in no way financial, legal or investment advice. Staking involves risks: rewards are never guaranteed and depend on the pool's block production and protocol parameters. Only commit what you can afford to have locked up. WILDR is not affiliated with IOHK / Input Output, Emurgo, or the Cardano Foundation.",
      metaTitle: "Pool metadata (CIP-6)",
      metaText: "Ticker WILDR · meta.json served from this site · on-chain hash published on the Transparency page.",
    },
    footer: {
      poolId: "Pool ID",
      meta: "meta.json (CIP-6)",
      explorers: "Explorers",
      guild: "Guild Operators — SPO guides",
      socials: "Community",
      disclaimer:
        "Informational site, not financial advice. WILDR is not affiliated with IOHK / Input Output, Emurgo, or the Cardano Foundation.",
      sources: "Public sources on GitHub",
      madeWith: "Tracker-free static site — Astro + Tailwind.",
    },
    misc: {
      skip: "Skip to content",
      copy: "Copy",
      copied: "Copied ✓",
      langLabel: "Language",
      backHome: "Back to home",
      notFoundTitle: "Page not found",
      notFoundText: "This page does not exist (or no longer does).",
    },
  },
} as const;

export function useTranslations(lang: Lang) {
  return ui[lang];
}
