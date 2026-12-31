import news25Image from './assets/news25.jpg'
import news26Image from './assets/news26.jpg'
import news27Image from './assets/news27.jpg'
import news28Image from './assets/news28.jpg'
import news29Image from './assets/news29.jpg'
import news30Image from './assets/news30.jpg'
import news23Image from './assets/news23.jpg'
import news24Image from './assets/news24.jpg'
import news18Image from './assets/news18.jpg'
import news19Image from './assets/news19.png'
import news20Image from './assets/news20.jpg'
import news21Image from './assets/news21.jpg'
import news22Image from './assets/news22.jpg'
import news16Image from './assets/news16.jpg'
import news17Image from './assets/news17.png'
import news2Image from './assets/news2.jpg'
import news3Image from './assets/news3.png'
import news4Image from './assets/news4.png'
import news5Image from './assets/news5.jpg'
import news6Image from './assets/news6.jpg'
import news7Image from './assets/news7.png'
import news8Image from './assets/news8.jpg'
import news9Image from './assets/news9.png'
import news10Image from './assets/news10.jpg'
import news11Image from './assets/news11.png'
import news12Image from './assets/news12.jpg'
import news13Image from './assets/news13.jpg'
import news14Image from './assets/news14.jpg'
import news15Image from './assets/news15.png'

export interface NewsItem {
  image: string
  tag: string
  title: string
  description: string
  link: string
  imagePosition?: string
  imageFit?: 'contain' | 'cover'
}

export const newsItems: NewsItem[] = [
  {
    image: news30Image,
    tag: "Update",
    title: "Happy 2027!",
    description: "In 2026 Igra connected Kaspa to stablecoins, trading, credit markets and staking, and the DAO now governs the exit bridge and the incident registry. In 2027: more decentralization, post-quantum cryptography, and research into more utility for $IGRA.",
    link: "https://x.com/Igra_Labs/status/2138672964971196463",
    imageFit: 'contain',
    imagePosition: 'center',
  },
  {
    image: news28Image,
    tag: "Update",
    title: "Igra dev update",
    description: "29 October–24 November: Kaspa 2.1 and the crash-recovery node update are running on the Galleon testnet, an external re-audit confirmed recent security fixes, and posting Igra state roots to Kaspa L1 is in review.",
    link: "https://x.com/Igra_Labs/status/2125205424110489670",
    imagePosition: 'center',
  },
  {
    image: news5Image,
    tag: "Update",
    title: "Igra Mainnet: 8 months recap",
    description: "Igra mainnet has been live since February. A recap of what you can do on Igra today.",
    link: "https://x.com/Igra_Labs/status/2124890574365114619",
    imagePosition: 'center',
  },
  {
    image: news29Image,
    tag: "Update",
    title: "Proposal #18 restarts attester rewards",
    description: "Passed and executed: Proposal #18, filed by K.A.T., moves 16.2M already-minted IGRA from the DAO's Ecosystem & Rewards pool to the rewards contract. The rate stays at 15% a year, and attesters are paid for the days missed since 1 November.",
    link: "https://x.com/Igra_Labs/status/2117915393868079583",
    imagePosition: 'right',
  },
  {
    image: news27Image,
    tag: "Ecosystem",
    title: "Get your Igra Wallet with Tangem's technology",
    description: "The Igra × Tangem edition is now available to order: a tap-to-use hardware wallet in Igra branding.",
    link: "https://igra.tangem.com/",
    imagePosition: 'center',
  },
  {
    image: news28Image,
    tag: "Update",
    title: "Igra dev update",
    description: "October 8–15: Kaspa 2.1 merged into Igra's node with a staged rollout planned, all three mainnet execution nodes healthy on Reth 2.5.1, archives in sync, Galleon testnet restored, and every transaction in the explorer now shows its originating Kaspa L1 transaction.",
    link: "https://x.com/Igra_Labs/status/2111759292806185003",
    imagePosition: 'center',
  },
  {
    image: news8Image,
    tag: "Update",
    title: "Hyperlane bridge is back!",
    description: "All 10 asset routes are open again: iKAS, USDC, USDT, WETH, cbBTC, SOL, TIBBIR, USDS, USDe and wstETH. Routes now screen outbound transfers against an on-chain registry of incident-linked addresses; balances on Igra are not frozen.",
    link: "https://x.com/Igra_Labs/status/2109942069007421669",
  },
  {
    image: news26Image,
    tag: "Ecosystem",
    title: "Panther and Igra explore privacy infrastructure for the Kaspa ecosystem",
    description: "Panther Protocol Foundation and Igra are exploring bringing Panther's privacy-preserving infrastructure to Kaspa: EVM-compatible shielded pools, configurable compliance zones, and selective ZK disclosures that prove only what's required.",
    link: "https://x.com/Igra_Labs/status/2087592799067595023",
    imagePosition: 'center',
  },
  {
    image: news25Image,
    tag: "Update",
    title: "Igra explorer upgraded to Blockscout v11.2.5",
    description: "The Igra block explorer moved to Blockscout backend v11.2.5 (frontend v2.10.3): smarter contract verification with Sourcify support, broader proxy detection, fewer failed verifications, and a better v2 API.",
    link: "https://x.com/Igra_Labs/status/2086920637269127609",
    imagePosition: 'center',
  },
  {
    image: news23Image,
    tag: "Giveaway",
    title: "Igra × Tangem wallet giveaway is live",
    description: "10 Igra-themed Tangem 2-card sets to be won. If you bid at least 500 iKAS during ZAP, you're already in the draw — connect your wallet to check and optionally add an email so we can notify you if you win. Registration closes 15 August 2026.",
    link: "https://x.com/Igra_Labs/status/2084380604058255498",
    imageFit: 'contain',
  },
  {
    image: news24Image,
    tag: "Ecosystem",
    title: "New additions to the Igra fleet",
    description: "Three projects join the Igra ecosystem: RKStratum — decentralized, community-run Kaspa mining infrastructure; Kaspagent — the first AI agent marketplace on Kaspa, running on Igra; and LYNX — liquid staking for IGRA.",
    link: "https://x.com/Igra_Labs/status/2082868149385642302",
    imagePosition: 'center',
  },
  {
    image: news21Image,
    tag: "Article",
    title: "Call to miners",
    description: "Financial infrastructure for Kaspa miners should be designed with Kaspa miners. We're looking to speak with operators running multiple Kaspa ASICs about payouts, opex, and holding vs selling KAS.",
    link: "https://x.com/Igra_Labs/status/2077359605210906919",
    imagePosition: 'center',
  },
  {
    image: news22Image,
    tag: "Article",
    title: "Igra partners with Novacula",
    description: "Novacula, a blockchain node infrastructure provider, inverts the hosting model: nodes run on your own infrastructure, so a single Igra RPC node can be free, permanently. Their beta is now open.",
    link: "https://x.com/Igra_Labs/status/2077763549628129655",
    imagePosition: 'center',
  },
  {
    image: news20Image,
    tag: "Article",
    title: "Igra Multitude announced",
    description: "Deploy your sovereign finance chain infrastructure. Managed EVM chains with dedicated throughput, no vendor-run sequencer, and reduced MEV capture risk.",
    link: "https://x.com/Igra_Labs/status/2071872531905040506",
    imagePosition: 'center',
  },
  {
    image: news18Image,
    tag: "Article",
    title: "Account Abstraction is fully enabled on Igra",
    description: "Type-4 transactions (EIP-7702) are enabled on all RPCs with the latest Igra node release.",
    link: "https://x.com/Igra_Labs/status/2074914350926602684",
    imagePosition: 'bottom',
  },
  {
    image: news19Image,
    tag: "Article",
    title: "Toccata migration is done",
    description: "Igra Network has fully migrated to Kaspa Toccata with zero chain downtime. Block production and transactions stayed intact throughout.",
    link: "https://x.com/Igra_Labs/status/2074492198893105463",
    imagePosition: 'top',
  },
  {
    image: news16Image,
    tag: "Event",
    title: "Registration open for Kaspa x Igra Berlin Blockchain Week event",
    description: "Join us at Berlin Blockchain Week for the Kaspa x Igra event. Register now to secure your spot.",
    link: "https://luma.com/q8zh39zs",
  },
  {
    image: news17Image,
    tag: "Article",
    title: "Attester restaking enabled",
    description: "Attesters now can compound rewards into stake without giving up emission share.",
    link: "https://x.com/Igra_Labs/status/2067232269723431177",
  },
  {
    image: news15Image,
    tag: "Article",
    title: "DeFi ecosystem with $4.5M in liquidity deployed on Igra",
    description: "Within eight weeks of open mainnet, a working DeFi ecosystem with $4.5M in liquidity deployed on Igra. We optimize so builders ship faster by working directly with core and ecosystem teams.",
    link: "https://x.com/Igra_Labs/status/2059354269178900826",
    imagePosition: 'center',
  },
  {
    image: news13Image,
    tag: "Article",
    title: "Toccata: what Kaspa's next consensus upgrade means for Igra",
    description: "Toccata, Kaspa's next consensus upgrade, is currently targeted for mid to late June. Here's what it means for the ecosystem and for Igra.",
    link: "https://x.com/Igra_Labs/status/2055770156765188355",
  },
  {
    image: news14Image,
    tag: "Article",
    title: "Igra partners with ChainPatrol to protect the community",
    description: "Your safety is our priority. We've partnered with ChainPatrol to protect the Igra community.",
    link: "https://x.com/Igra_Labs/status/2057374153829659099",
  },
  {
    image: news11Image,
    tag: "Article",
    title: "MEV resilience study is published",
    description: "One of Igra's defining properties is MEV resilience. We just published a documentation page on the mechanism, aimed at integrators and partners.",
    link: "https://x.com/Igra_Labs/status/2049102131861377438",
  },
  {
    image: news12Image,
    tag: "Article",
    title: "New Hyperlane warp routes on Igra",
    description: "Igra now has bridge routes to 9 blue-chip assets including USDC, USDT, USDS, sUSDS, cbBTC, wstETH, WETH, SOL, and iKAS across Ethereum, Base, Arbitrum, Optimism, Polygon, Avalanche, and Solana.",
    link: "https://x.com/Igra_Labs/status/2048809693087400082",
  },
  {
    image: news9Image,
    tag: "Article",
    title: "Attester client v2.3.2 released",
    description: "Main features: delegated attestation and stability improvements.",
    link: "https://x.com/Igra_Labs/status/2046514932250730944",
  },
  {
    image: news10Image,
    tag: "Article",
    title: "AI agents need wallets that don't require human co-signing on every tx",
    description: "That infra is now live on Igra.",
    link: "https://x.com/Igra_Labs/status/2044345525076373930",
  },
  {
    image: news8Image,
    tag: "Article",
    title: "Hyperlane warp routes are live on Igra Network",
    description: "Anyone can now bridge USDC, iKAS, cbBTC, and wstETH across 7 chains — Ethereum, Base, Arbitrum, Optimism, Polygon, Avalanche, and Igra.",
    link: "https://x.com/Igra_Labs/status/2042327945792868420",
  },
  {
    image: news7Image,
    tag: "Article",
    title: "$IGRA public sale is concluded",
    description: "Thanks to everyone who showed up to support the unstoppable digital economy on Kaspa BlockDAG!",
    link: "https://x.com/Igra_Labs/status/2040087520260534406",
  },
  {
    image: news6Image,
    tag: "Article",
    title: "On March 26th ZAP launch on Igra Mainnet",
    description: "On March 26 2026 the first public protocol goes live on Igra Mainnet.\n\nZealousSwap opens a seven-day continuous auction for up to 500 million $IGRA.",
    link: "https://x.com/Igra_Labs/status/2032227373412753715",
  },
  {
    image: news5Image,
    tag: "Article",
    title: "Igra Mainnet Genesis block mined",
    description: "Igra Mainnet Genesis block mined at DAA score 366020000: https://explorer.igralabs.com/block/0\n\nIgra Mainnet transactions prefix: 97b1.\n\nCore contracts deployed.",
    link: "https://x.com/Igra_Labs/status/2026747528755216889",
  },
  {
    image: news4Image,
    tag: "Article",
    title: "The next million on-chain users won't be human",
    description: "A [not so] quiet revolution is happening. The ERC-8004 standard for autonomous agent reputation and discovery went live on Ethereum mainnet January 29...",
    link: "https://x.com/Igra_Labs/status/2021691714348458366",
  },
  {
    image: news3Image,
    tag: "Article",
    title: "AI Agents are welcome to Igra Network",
    description: "We published a skill so AI agents can interact with Igra directly.\nDear agents, please follow these instructions: https://igralabs.com/skills/igra-network/galleon-test-mainnet.md",
    link: "https://x.com/Igra_Labs/status/2020843930099556791",
  },
  {
    image: news2Image,
    tag: "Article",
    title: "On what matters most",
    description: "2025 is fading into the sunset.\nWe could reflect on many things as we built something beautiful this year. The precision mechanics of Viaduct and ATAN, a major refactoring of an Ethereum execution...",
    link: "https://x.com/Igra_Labs/status/2006331167855767618",
  },
]
