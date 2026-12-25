// Product schematics share a scale-independent drawing style. No dimensions implied.
const units = {
  'bag-filters': [
    'Bag filter section showing fabric bags, a clean air chamber and a dust hopper',
    'Fabric bags separate dust from the air stream.',
    `<path d="M150 90H450V265L324 336H276L150 265Z"/>
    <path d="M276 336H324V357H276Z M150 90V47H450V90Z M450 53H528V83H450Z M150 192H70V226H150Z"/>
    <path d="M143 90H457 M143 265H457 M157 270V355H174V279 M443 270V355H426V279"/>
    ${[194,247,300,353,406].map(x=>`<path d="M${x-16} 90v139a16 16 0 0 0 32 0V90" fill="#fafbfc"/><path d="M${x} 134V65" class="flow"/>`).join('')}
    <path class="flow" d="M48 209H140 M463 68H549 M300 280V322"/>
    <path d="M259 358H341 M55 192H70 M55 226H70"/>`
  ],
  'dust-collectors': [
    'Cyclone collector schematic with a side inlet, upper outlet and collection bin',
    'One possible layout with a cyclone and collection bin.',
    `<path d="M180 78H56V119H180Z M274 30H326V73H274Z"/>
    <path d="M180 68H420V151L327 283H273L180 151Z"/>
    <ellipse cx="300" cy="68" rx="120" ry="14"/>
    <path d="M274 68V32H326V68 M170 151H430 M181 161V355H196V177 M419 161V355H404V177"/>
    <path d="M273 283H327V299H273Z M230 300H370V354H230Z M222 299H378 M230 313H370 M230 341H370"/>
    <path class="flow" d="M43 99H155 M300 111V21 M209 99C426 87 457 145 294 139S207 205 326 189S325 244 300 261"/>`
  ],
  'ms-tanks': [
    'Vertical cylindrical tank with top inlet, access cover, lower outlet and support legs',
    'Example tank layout with inlet, outlet and access cover.',
    `<path d="M175 290V354H207V298 M393 298V354H425V290 M156 355H226 M374 355H444"/>
    <path d="M431 246H493V275H431Z M493 237V284 M501 237V284"/>
    <path d="M149 89V280C149 337 451 337 451 280V89Z" fill="url(#steel)"/>
    <ellipse cx="300" cy="89" rx="151" ry="40"/>
    <path d="M149 176C149 233 451 233 451 176 M149 264C149 321 451 321 451 264" fill="none"/>
    <path d="M249 78V53H351V78Q300 96 249 78Z"/><ellipse cx="300" cy="53" rx="58" ry="13"/>
    <path d="M281 49V32H319V49 M183 92V55H208V92Z M176 54H215"/>
    <circle cx="300" cy="243" r="32"/><circle cx="300" cy="243" r="24" fill="#f9fafb"/>
    <path class="flow" d="M195 18V44 M463 260H550"/>`
  ],
  'roof-extractors': [
    'Roof extractor section showing upward airflow from indoors and discharge beneath a weather hood',
    'Air rises through the roof opening and exits beneath the hood.',
    `<path d="M40 284H203V302H40 M560 284H397V302H560 M190 284V238H410V284 M176 238H424"/>
    <path d="M212 239V130H388V239Z M216 130L193 88 M384 130L407 88"/>
    <path d="M99 135L141 72Q300 5 459 72L501 135Z" fill="url(#steel)"/>
    <path d="M93 135H507 M205 162H395 M205 221H395 M249 162V189H351V162"/>
    <path d="M300 189V204 M300 204Q228 174 229 201Q231 219 300 204Q372 234 371 207Q369 189 300 204" fill="#566c7a"/>
    <path class="flow" d="M268 354V257 M332 354V257 M193 218V171H86 M407 218V171H514"/>`
  ],
};
export function diagram(product) {
  const drawing = units[product.slug];
  if (!drawing) return '';
  const [alt, caption, shapes] = drawing;
  return `<figure class="equipment-diagram">
    <svg viewBox="0 0 600 380" role="img" aria-label="${alt}">
      <defs>
        <linearGradient id="steel"><stop stop-color="#b4c3cc"/><stop offset=".38" stop-color="#fff"/><stop offset="1" stop-color="#a7bac6"/></linearGradient>
        <marker id="tip" viewBox="0 0 10 10" markerWidth="4" markerHeight="4" refX="8" refY="5" orient="auto"><path fill="#ae490c" d="M0 0L10 5L0 10Z"/></marker>
      </defs>
      <g stroke="#263d4d" stroke-width="3" fill="#d4dfe5" stroke-linejoin="round">${shapes}</g>
    </svg>
    <figcaption>Concept diagram · ${caption}</figcaption>
  </figure>`;
}
