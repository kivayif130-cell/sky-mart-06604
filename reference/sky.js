// The scenery behind the 3D stage. All coordinates are in the 1600 x 950 sky.
globalThis.skySVG = function () {
  const cloud = (x, y, w, h, opacity, speed, kind = 'bank') =>
    `<g transform="translate(${x} ${y}) scale(${w / 440} ${h / 180})" opacity="${opacity}">
       <use href="#sm-${kind}" class="sm-drift" style="animation-duration:${speed}s;animation-delay:-${Math.abs(x % 23)}s"/>
     </g>`;
  const gull = (x, y, size, angle) =>
    `<use href="#sm-gull" transform="translate(${x} ${y}) rotate(${angle}) scale(${size})"/>`;
  const grove = (x, y, scale, trees) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">
      <use href="#sm-isle"/>
      ${trees.map(([dx, dy, s]) => `<use href="#sm-tree" transform="translate(${dx} ${dy}) scale(${s})"/>`).join('')}
    </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="100%" height="100%"
    viewBox="0 0 1600 950" preserveAspectRatio="xMidYMid slice"
    style="position:absolute;inset:0;display:block;pointer-events:none">
  <style>
    @keyframes sm-float-cloud { from {transform:translateX(-18px)} to {transform:translateX(18px)} }
    @keyframes sm-turn-sails { to {transform:rotate(360deg)} }
    .sm-drift {animation:sm-float-cloud 32s ease-in-out infinite alternate}
    .sm-sails {animation:sm-turn-sails 36s linear infinite}
    @media (prefers-reduced-motion: reduce) {.sm-drift,.sm-sails {animation:none}}
  </style>
  <defs>
    <linearGradient id="sm-air" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#62b8f6"/>
      <stop offset=".31" stop-color="#83d2fc"/>
      <stop offset=".64" stop-color="#a8e6ff"/>
      <stop offset=".83" stop-color="#c4f4ff"/>
      <stop offset="1" stop-color="#96d8ff"/>
    </linearGradient>
    <radialGradient id="sm-light" cx="16%" cy="-7%" r="78%">
      <stop stop-color="#e2fff8" stop-opacity=".37"/>
      <stop offset=".68" stop-color="#cefbff" stop-opacity=".08"/>
      <stop offset="1" stop-color="#cffbff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sm-cloudshade" x1=".42" y1="0" x2=".54" y2="1">
      <stop stop-color="#fffef6"/><stop offset=".36" stop-color="#f8feff"/>
      <stop offset=".65" stop-color="#e3f6ff"/><stop offset="1" stop-color="#b0e1fc"/>
    </linearGradient>
    <linearGradient id="sm-puff" x1=".2" y1=".13" x2=".48" y2=".92">
      <stop stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#f6fdff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="sm-haze" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#fcffff"/><stop offset="1" stop-color="#daefff"/>
    </linearGradient>
    <linearGradient id="sm-grass" x1=".1" y1=".1" x2=".7" y2=".9">
      <stop stop-color="#dcf598"/><stop offset="1" stop-color="#87d8ae"/>
    </linearGradient>
    <linearGradient id="sm-leaf" x1=".1" y1="0" x2=".8" y2=".9">
      <stop stop-color="#c6ef9a"/><stop offset="1" stop-color="#52bcaa"/>
    </linearGradient>
    <g id="sm-bank">
      <path fill="url(#sm-cloudshade)" d="M2-17Q2-43 40-47C43-77 71-100 106-92Q110-127 147-126
        C169-195 270-195 291-116Q330-120 342-81C368-88 396-74 398-47Q434-46 438-19
        C440-5 426-4 405-3Q381 6 350 1C307 10 251 6 205 6Q155 10 129 4Q90 8 72 3C17 5 0-2 2-17Z"/>
      <path fill="url(#sm-puff)" d="M114-72Q102-126 157-118C174-193 275-178 281-110
        Q275-83 247-90C221-126 158-105 171-55Z"/>
      <path fill="url(#sm-puff)" d="M16-15Q11-47 53-41C61-100 143-102 144-38Q207-77 236-19Z"/>
      <path fill="url(#sm-puff)" d="M220-44C220-80 270-103 297-69C330-88 366-54 360-32Z"/>
      <path fill="#98d8fc" opacity=".28" d="M32-9Q53-26 84-19Q118-53 160-26Q183-40 224-23
        C245-18 285-30 303-25Q340-53 373-24Q398-17 430-18Q425-6 379-8L221 0Z"/>
      <path fill="url(#sm-puff)" d="M84-4Q104-42 155-18C190-63 267-54 287-14Q315-31 339-3Z"/>
    </g>
    <g id="sm-ledge">
      <path fill="url(#sm-cloudshade)" d="M4-4Q9-19 56-20Q64-44 99-45C123-108 203-96 216-44
        Q234-59 257-42C270-74 334-80 344-31Q389-31 400-13Q433-11 439-5Q429 3 387 0
        Q272 8 220 2L91 3Q12 5 4-4Z"/>
      <path fill="url(#sm-puff)" d="M65-12Q68-51 116-40C121-91 199-93 209-35
        C176-62 152-35 149-14Z"/>
      <path fill="url(#sm-puff)" d="M185-14Q204-56 268-33Q298-65 334-28Q361-34 380-7Z"/>
    </g>
    <g id="sm-gull" fill="#ffffff">
      <path d="M-18-5Q-6-7 0-.4Q6-8 17-9Q6-5 1 4Q-7-3-18-5Z"/>
    </g>
    <g id="sm-isle">
      <!-- Faceted, tapering basalt and a padded rim of turf. -->
      <path fill="#78adc3" d="M-119 1L-88 46L-68 53L-57 76L-22 81L-10 105L18 103L26 82L43 80L66 54L88 49L113 4Z"/>
      <path fill="#96bdbf" d="M-116 0L-88 46L-61 57L-72 22L-23 33L-24 81L-52 75L-68 53Z"/>
      <path fill="#9bc9c7" d="M-73 23L-33 19L-53 68Z"/>
      <path fill="#629fc2" d="M-23 27L6 33L18 103L26 82L51 23L20 38L-10 105L-22 81Z"/>
      <path fill="#5a95b5" d="M72 12L98 6L89 48L68 53L59 64Z"/>
      <path fill="#aad1c7" d="M-109 17L-84 15L-86 39L-98 34Z"/>
      <path fill="#73c9b1" d="M-122-6L-114 17L-87 28L-64 25L-55 38L-15 37L-2 45L23 39L54 37L72 26L100 24L118 9L115-7Z"/>
      <path fill="url(#sm-grass)" d="M-122-6L-91-22L-48-28L17-33L88-25L115-7L118 4L93 18L46 26L-12 29L-67 22L-100 15L-119 7Z"/>
      <path fill="#bbeca8" d="M-122-6L-86 10L-74 17L-25 27L-67 22L-100 15L-119 7Z"/>
      <path fill="#8cd3a9" d="M5 27L28 17L62 13L95 1L105 12L83 20L43 27Z"/>
      <path fill="#a0c6ce" d="M-64 93L-55 88L-47 96L-55 108L-66 101ZM60 85L65 77L75 81L71 91Z"/>
      <path fill="#ddf2c8" d="M-60 7L-55-3L-44-5L-37 4L-40 9ZM60 8L66-1L76 1L79 10Z"/>
      <path fill="#90b9c4" d="M-45-4L-37 4L-40 9L-49 8ZM66 5L76 1L79 10L67 10Z"/>
    </g>
    <g id="sm-tree">
      <ellipse cx="10" cy="1" rx="18" ry="4.3" fill="#4fb0a7" opacity=".43"/>
      <path d="M-3 1L-2-30H2L4 1Z" fill="#759e99"/>
      <path d="M-18-22L-13-42L-3-54L9-51L19-34L17-20L7-13L-8-14Z" fill="url(#sm-leaf)"/>
      <path d="M-8-14L3-24L9-51L19-34L17-20L7-13Z" fill="#42ada4" opacity=".6"/>
      <path d="M-16-32L-11-44L-3-54L3-43L-6-32Z" fill="#d6f398" opacity=".5"/>
    </g>
    <g id="sm-mill">
      <path d="M-30 0L27-4L62 4L14 9Z" fill="#5cb5ae" opacity=".39"/>
      <path d="M-29-2L-20-79H20L30-2L10 3L-10 3Z" fill="#fff1cf"/>
      <path d="M13-77L20-79L30-2L10 3L-3 3Z" fill="#bbd6d1"/>
      <path d="M-28-79L-2-110L23-80L25-73L-26-74Z" fill="#e79679"/>
      <path d="M-2-110L23-80L25-73L4-74Z" fill="#c17e75"/>
      <path d="M-18 2V-15A7 7 0 0 1-4-15V3ZM7-40V-51H15V-40Z" fill="#6796a2"/>
      <g transform="translate(-5 -77) rotate(29)">
        <g class="sm-sails">
          ${[0,90,180,270].map(angle => `<g transform="rotate(${angle})">
            <path d="M-2-17L-15-28L-17-68L-2-70Z" fill="#fffde5"/>
            <path d="M0 0V-70" stroke="#719aac" stroke-width="3" stroke-linecap="round"/>
            <path d="M0-65L-16-62M0-50L-15-47M0-35L-14-32" stroke="#ccb89a" stroke-width="2"/>
          </g>`).join('')}
          <circle r="7" fill="#e37054"/><circle r="3" fill="#fff5cb"/>
        </g>
      </g>
    </g>
  </defs>
  <rect width="1600" height="950" fill="url(#sm-air)"/>
  <rect width="1600" height="950" fill="url(#sm-light)"/>
  <g fill="#edffff" opacity=".28">
    <path d="M-40 86Q237 111 528 90Q365 105 218 105L89 104Z"/>
    <path d="M1693 175Q1441 148 1240 168Q1501 136 1693 157Z"/>
    <path d="M-30 462L205 442L151 443L101 449L-30 455Z"/>
  </g>
  ${cloud(-203, 234, 530, 215, .81, 37)}
  ${cloud(183, 243, 183, 71, .65, 33, 'ledge')}
  ${cloud(426, 176, 244, 73, .36, 44, 'ledge')}
  ${cloud(970, 133, 214, 60, .46, 32, 'ledge')}
  ${cloud(1352, 219, 461, 166, .79, 36)}
  ${cloud(1020, 342, 382, 123, .54, 43, 'ledge')}
  ${cloud(1171, 348, 558, 98, .5, 40, 'ledge')}
  ${cloud(-181, 542, 348, 115, .68, 29)}
  ${cloud(190, 613, 359, 127, .52, 40, 'ledge')}
  <g opacity=".78">
    ${grove(1370, 317, .85, [[-78,-6,.78],[-52,-14,1.17],[73,-10,.94],[87,2,.5],[45,7,.53]])}
    <use href="#sm-mill" transform="translate(1370 316) scale(.85)"/>
  </g>
  <g opacity=".57">
    ${grove(144, 586, .7, [[-75,-7,.8],[-47,-12,1.27],[-16,8,.77],[21,-4,1.38],[46,6,.87],[66,-7,.78]])}
  </g>
  <g opacity=".38">
    ${grove(1540, 528, .37, [[-54,-8,.9],[-25,-1,1.18],[23,7,.78]])}
  </g>
  ${cloud(1408, 478, 373, 115, .75, 30, 'ledge')}
  ${cloud(1115, 618, 358, 127, .46, 42, 'ledge')}
  ${gull(369, 201, .85, -17)}
  ${gull(402, 174, .6, 7)}
  ${gull(434, 192, .4, 3)}
  ${gull(634, 205, .53, -8)}
  ${gull(1195, 246, .77, 11)}
  ${gull(1221, 225, .55, -4)}
  ${gull(1266, 480, .8, -12)}
  ${gull(1304, 500, .55, 12)}
  <path fill="url(#sm-haze)" opacity=".5" d="M-20 751Q195 692 479 743Q786 795 1079 738Q1403 666 1620 731V977H-20Z"/>
  ${cloud(-210, 833, 648, 219, .87, 36)}
  ${cloud(1138, 810, 679, 244, .93, 38)}
  ${cloud(250, 853, 486, 142, .85, 27, 'ledge')}
  ${cloud(743, 874, 556, 195, .78, 39)}
  ${cloud(-230, 999, 955, 237, .99, 30)}
  ${cloud(423, 982, 624, 182, .95, 26, 'ledge')}
  ${cloud(842, 1005, 818, 230, .98, 30)}
  ${cloud(1192, 963, 841, 359, .99, 26)}
  </svg>`;
};
