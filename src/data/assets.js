const svg = (content, viewBox = '0 0 200 200') => {
  const [, , width, height] = viewBox.split(' ').map(Number);
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}" fill="none">${content}</svg>`,
  )}`;
};

const runnerArt = ({ body, dark, skin, hair, shirt }) => svg(`
  <ellipse cx="100" cy="181" rx="50" ry="10" fill="#020617" opacity=".28"/>
  <path d="M76 137l-5 35h22l8-35M124 137l5 35h-22l-8-35" fill="#1e293b"/>
  <path d="M67 169h28v14H60c0-8 3-12 7-14ZM133 169h-28v14h35c0-8-3-12-7-14Z" fill="#e2e8f0"/>
  <path d="M67 101c-12 8-17 25-15 43l16 3 12-35M133 101c12 8 17 25 15 43l-16 3-12-35" fill="${dark}"/>
  <circle cx="53" cy="145" r="9" fill="${skin}"/><circle cx="147" cy="145" r="9" fill="${skin}"/>
  <rect x="63" y="91" width="74" height="62" rx="24" fill="${body}"/>
  <path d="M64 126c22 12 50 12 72 0v19c0 5-4 8-9 8H73c-5 0-9-3-9-8v-19Z" fill="${dark}" opacity=".72"/>
  <circle cx="100" cy="59" r="35" fill="${skin}"/>
  <path d="M66 60c-2-28 14-43 36-43 24 0 37 17 33 45l-10-17c-17 8-35 7-51-2l-8 17Z" fill="${hair}"/>
  <path d="M68 48c-7 12-6 28 1 38l7-8-2-25M132 48c7 12 6 28-1 38l-7-8 2-25" fill="${hair}"/>
  <circle cx="87" cy="61" r="3.5" fill="#172033"/><circle cx="113" cy="61" r="3.5" fill="#172033"/>
  <path d="M90 75c6 5 14 5 20 0" stroke="#9a5f4b" stroke-width="3" stroke-linecap="round"/>
  <circle cx="78" cy="70" r="5" fill="#fb7185" opacity=".28"/><circle cx="122" cy="70" r="5" fill="#fb7185" opacity=".28"/>
  <rect x="78" y="105" width="44" height="25" rx="8" fill="${shirt}"/>
  <path d="M103 108h-9l5 7h-6l12 11-3-9h7l-6-9Z" fill="${dark}"/>
`);

const robotArt = svg(`
  <ellipse cx="100" cy="181" rx="50" ry="10" fill="#020617" opacity=".28"/>
  <path d="M77 139l-4 33h22l6-33M123 139l4 33h-22l-6-33" fill="#334155"/>
  <path d="M68 169h29v13H60c0-7 3-11 8-13ZM132 169h-29v13h37c0-7-3-11-8-13Z" fill="#a5f3fc"/>
  <path d="M65 105c-13 7-18 24-16 40l17 2 11-34M135 105c13 7 18 24 16 40l-17 2-11-34" fill="#0e7490"/>
  <circle cx="51" cy="145" r="10" fill="#67e8f9"/><circle cx="149" cy="145" r="10" fill="#67e8f9"/>
  <rect x="62" y="91" width="76" height="63" rx="22" fill="#22d3ee"/>
  <rect x="77" y="107" width="46" height="28" rx="9" fill="#0b1322"/>
  <circle cx="100" cy="121" r="8" fill="#a7f3d0"/><path d="M100 114v14M93 121h14" stroke="#0f766e" stroke-width="2"/>
  <path d="M100 25V13" stroke="#67e8f9" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="11" r="7" fill="#fbbf24"/>
  <rect x="64" y="28" width="72" height="66" rx="25" fill="#a5f3fc"/>
  <rect x="72" y="42" width="56" height="36" rx="15" fill="#16233a"/>
  <circle cx="88" cy="59" r="5" fill="#22d3ee"/><circle cx="112" cy="59" r="5" fill="#22d3ee"/>
  <path d="M90 69h20" stroke="#67e8f9" stroke-width="3" stroke-linecap="round"/>
  <path d="M64 48H54v22h10M136 48h10v22h-10" fill="#22d3ee"/>
`);

const starArt = svg(`
  <circle cx="100" cy="100" r="78" fill="#fbbf24" opacity=".12"/>
  <path d="m100 20 23 47 52 8-38 36 9 52-46-25-46 25 9-52-38-36 52-8 23-47Z" fill="#fbbf24" stroke="#fde68a" stroke-width="6" stroke-linejoin="round"/>
  <path d="m100 43 15 32 35 5-26 24 7 35-31-17-31 17 7-35-26-24 35-5 15-32Z" fill="#f59e0b" opacity=".55"/>
  <circle cx="83" cy="91" r="5" fill="#78350f"/><circle cx="117" cy="91" r="5" fill="#78350f"/>
  <path d="M88 108c8 7 16 7 24 0" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
`);

const gemArt = svg(`
  <circle cx="100" cy="100" r="78" fill="#22d3ee" opacity=".12"/>
  <path d="m100 18 62 52-62 112-62-112 62-52Z" fill="#22d3ee" stroke="#a5f3fc" stroke-width="5" stroke-linejoin="round"/>
  <path d="m38 70 62 24 62-24M100 18v104l62-52M100 18 38 70l62 24 62-24M100 182l-62-112 62 24 62-24-62 112Z" stroke="#0e7490" stroke-width="4" stroke-linejoin="round"/>
  <path d="m100 18 62 52-62 24-62-24 62-52Z" fill="#67e8f9" opacity=".65"/>
  <path d="m69 54 20-20" stroke="white" stroke-width="7" stroke-linecap="round" opacity=".8"/>
`);

const coinArt = svg(`
  <circle cx="100" cy="100" r="78" fill="#fb923c" opacity=".12"/>
  <circle cx="100" cy="100" r="72" fill="#f59e0b" stroke="#fde68a" stroke-width="7"/>
  <circle cx="100" cy="100" r="54" fill="#fbbf24" stroke="#d97706" stroke-width="4" stroke-dasharray="5 6"/>
  <path d="M100 52v96M76 72c0-14 48-14 48 2 0 20-48 10-48 32 0 18 48 18 48 0" stroke="#fff7ed" stroke-width="10" stroke-linecap="round"/>
`);

const barrierArt = svg(`
  <ellipse cx="100" cy="178" rx="76" ry="10" fill="#020617" opacity=".25"/>
  <path d="M55 118 40 174h18l20-56M145 118l15 56h-18l-20-56" fill="#94a3b8"/>
  <rect x="22" y="55" width="156" height="76" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="5"/>
  <path d="m42 55-25 38v38h28l25-38V55H42ZM91 55 55 131h38l36-76H91ZM140 55l-36 76h38l36-38V55h-38Z" fill="#fb7185"/>
  <rect x="22" y="55" width="156" height="76" rx="12" stroke="#e2e8f0" stroke-width="5"/>
  <circle cx="45" cy="145" r="7" fill="#fbbf24"/><circle cx="155" cy="145" r="7" fill="#fbbf24"/>
`);

const crateArt = svg(`
  <ellipse cx="100" cy="178" rx="70" ry="10" fill="#020617" opacity=".25"/>
  <path d="m100 25 70 35v85l-70 35-70-35V60l70-35Z" fill="#c2410c" stroke="#fdba74" stroke-width="5" stroke-linejoin="round"/>
  <path d="m30 60 70 35 70-35M100 95v85" stroke="#7c2d12" stroke-width="5"/>
  <path d="m30 60 70-35 70 35-70 35-70-35Z" fill="#fb923c"/>
  <path d="m48 73 84 77M152 73l-84 77" stroke="#fed7aa" stroke-width="13" opacity=".8"/>
  <path d="m100 25 70 35v85l-70 35-70-35V60l70-35Z" stroke="#ffedd5" stroke-width="5" stroke-linejoin="round"/>
  <rect x="77" y="105" width="46" height="28" rx="5" fill="#fff7ed" transform="rotate(0 100 119)"/>
  <path d="M88 119h24M100 107v24" stroke="#c2410c" stroke-width="5" stroke-linecap="round"/>
`);

const signalArt = svg(`
  <ellipse cx="100" cy="178" rx="62" ry="10" fill="#020617" opacity=".25"/>
  <path d="M82 118h36l14 60H68l14-60Z" fill="#475569"/>
  <rect x="45" y="169" width="110" height="14" rx="7" fill="#94a3b8"/>
  <rect x="55" y="20" width="90" height="112" rx="28" fill="#1e293b" stroke="#94a3b8" stroke-width="5"/>
  <circle cx="100" cy="51" r="20" fill="#fb7185"/><circle cx="100" cy="51" r="11" fill="#fecdd3"/>
  <circle cx="100" cy="99" r="20" fill="#334155"/><circle cx="100" cy="99" r="10" fill="#64748b"/>
  <path d="M100 20V8M77 27 68 17M123 27l9-10" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>
`);

const midnightBg = svg(`
  <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#070d1a"/><stop offset="1" stop-color="#16324a"/></linearGradient><linearGradient id="road" x2="0" y2="1"><stop stop-color="#1e293b"/><stop offset="1" stop-color="#080e1a"/></linearGradient></defs>
  <rect width="960" height="600" fill="url(#sky)"/>
  <circle cx="740" cy="100" r="48" fill="#a5f3fc" opacity=".12"/><circle cx="740" cy="100" r="30" fill="#67e8f9" opacity=".22"/>
  <path d="M0 240V120h90v120M70 240V80h120v160M170 240V145h85v95M735 240V105h105v135M820 240V55h140v185" fill="#0b1322"/>
  <path d="M95 135h20M115 135h20M95 165h20M115 165h20M850 100h22M890 100h22M850 135h22M890 135h22" stroke="#22d3ee" stroke-width="8" opacity=".45"/>
  <path d="M410 205h140l310 395H100l310-395Z" fill="url(#road)"/>
  <path d="m410 205-310 395M550 205l310 395" stroke="#22d3ee" stroke-width="5" opacity=".5"/>
  <path d="M480 205 420 600M480 205l60 395" stroke="#94a3b8" stroke-width="3" stroke-dasharray="18 20" opacity=".28"/>
  <path d="M0 510 410 205M960 510 550 205" stroke="#334155" stroke-width="12"/>
  <path d="M60 390h70M830 390h70M160 300h45M755 300h45" stroke="#67e8f9" stroke-width="8" stroke-linecap="round" opacity=".65"/>
`, '0 0 960 600');

const neonBg = svg(`
  <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#111c3a"/><stop offset=".65" stop-color="#17456b"/><stop offset="1" stop-color="#0b1322"/></linearGradient></defs>
  <rect width="960" height="600" fill="url(#sky)"/>
  <circle cx="480" cy="125" r="65" fill="#c4b5fd" opacity=".8"/><circle cx="505" cy="105" r="65" fill="#17456b"/>
  <path d="M0 330V190h80v140h35V120h105v210h45V220h90v110h40V155h80v175h50V95h110v235h45V185h95v145h35V130h100v200Z" fill="#0b1322"/>
  <path d="M125 160h45M125 195h45M585 140h55M585 180h55M835 170h45M835 210h45" stroke="#22d3ee" stroke-width="9" opacity=".55"/>
  <path d="M410 280h140l310 320H100l310-320Z" fill="#111c2e"/>
  <path d="m410 280-310 320M550 280l310 320" stroke="#a78bfa" stroke-width="5" opacity=".7"/>
  <path d="M480 280 420 600M480 280l60 320" stroke="#67e8f9" stroke-width="4" stroke-dasharray="20 22" opacity=".45"/>
`, '0 0 960 600');

const sunsetBg = svg(`
  <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#312e81"/><stop offset=".55" stop-color="#9f4d8f"/><stop offset="1" stop-color="#fb923c"/></linearGradient></defs>
  <rect width="960" height="600" fill="url(#sky)"/>
  <circle cx="480" cy="210" r="92" fill="#fde68a" opacity=".9"/>
  <path d="m0 350 180-150 130 110 150-170 180 190 140-130 180 150v250H0V350Z" fill="#312e81" opacity=".72"/>
  <path d="m0 410 220-120 160 100 190-130 170 130 220-90v300H0V410Z" fill="#1e1b4b" opacity=".85"/>
  <path d="M410 330h140l310 270H100l310-270Z" fill="#111c2e"/>
  <path d="m410 330-310 270M550 330l310 270" stroke="#fbbf24" stroke-width="5" opacity=".7"/>
  <path d="M480 330 420 600M480 330l60 270" stroke="#fde68a" stroke-width="4" stroke-dasharray="20 22" opacity=".5"/>
`, '0 0 960 600');

export const categoryMeta = {
  runner: {
    label: 'Runner',
    description: 'Choose the hero who will run through your game.',
  },
  collectible: {
    label: 'Collectible',
    description: 'Pick the rewarding object players will chase.',
  },
  obstacle: {
    label: 'Obstacle',
    description: 'Choose what players must jump over or avoid.',
  },
  background: {
    label: 'Background',
    description: 'Set the world your runner will call home.',
  },
};

export const createDefaultLibrary = () => ({
  runner: [
    { id: 'runner-nova', name: 'Nova', src: runnerArt({ body: '#22d3ee', dark: '#0e7490', skin: '#f2c49b', hair: '#17233c', shirt: '#ecfeff' }) },
    { id: 'runner-blaze', name: 'Blaze', src: runnerArt({ body: '#fb923c', dark: '#c2410c', skin: '#c98d64', hair: '#431d1d', shirt: '#fff7ed' }) },
    { id: 'runner-mint', name: 'Mint Bot', src: robotArt },
  ],
  collectible: [
    { id: 'collectible-star', name: 'Energy Star', src: starArt },
    { id: 'collectible-gem', name: 'Cyan Gem', src: gemArt },
    { id: 'collectible-coin', name: 'Sun Coin', src: coinArt },
  ],
  obstacle: [
    { id: 'obstacle-barrier', name: 'Track Barrier', src: barrierArt },
    { id: 'obstacle-crate', name: 'Cargo Crate', src: crateArt },
    { id: 'obstacle-signal', name: 'Signal Block', src: signalArt },
  ],
  background: [
    { id: 'background-midnight', name: 'Midnight Depot', src: midnightBg },
    { id: 'background-neon', name: 'Neon Skyline', src: neonBg },
    { id: 'background-sunset', name: 'Sunset Tracks', src: sunsetBg },
  ],
});

export const createDefaultSelection = () => {
  const library = createDefaultLibrary();
  return Object.fromEntries(
    Object.entries(library).map(([category, items]) => [category, items[0]]),
  );
};
