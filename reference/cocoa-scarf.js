// 可可的围巾。两圈错开的软围脖和垂片共用同一种针法，换方向后针脚仍沿布料走向。
globalThis.cocoaScarf = function (doll, {part}) {
  const {sin, cos, PI, min, max} = Math, tau = PI * 2;
  const shades = Array.from({length: 32}, (_, i) => {
    const gain = .67 + i * .0127;
    return '#' + [92, 153, 141].map(c => Math.round(c * gain).toString(16)).join('');
  });
  const yarn = light => shades[max(0, min(31, Math.round(light * 31)))];

  // Each course bends the yarn in a chevron. The two legs bulge slightly
  // above the cloth, with shaded grooves where adjacent loops interlock.
  function stitch(s, r) {
    const leg = tau * r;
    const loop = .5 + .5 * cos(tau * (s - .285 * cos(leg)));
    return loop * (.76 - .24 * cos(leg * 2));
  }

  part('可可 · 海盐针织围巾', doll, 0, 0, 0, 'knit', g => {
    for (const upper of [false, true]) {
      const count = upper ? 56 : 54;
      const relief = (u, v) => stitch(count * u + (upper ? .34 : 0), 9 * v + .25);
      g.surface(count * 8, 48, (u, v) => {
        const a = tau * u, b = tau * v;
        const h = .0047 * (relief(u, v) - .4) + .0016 * sin(7 * a + b);
        const drop = (upper ? .018 : .022) * cos(a) - (upper ? .017 : .026) * sin(a) + .009 * cos(2 * a + .55) - (upper ? 0 : .036 * max(0, -sin(a * 2)));
        return [
          ((.329 + .012 * sin(a)) + (.069 + h) * cos(b)) * sin(a),
          (upper ? .688 : .605) - drop + (.064 + h) * sin(b),
          (upper ? .009 : .018) + (.289 + (.063 + h) * cos(b)) * cos(a)
        ];
      }, (u, v) => {
        const contact = sin(tau * v) * (upper ? -.27 : .34);
        return yarn(.44 + .61 * relief(u, v) - max(0, contact) + .04 * sin(tau * (7 * u + v))
          - (upper ? .25 * max(0,sin(tau*v+.4)) : .16 * max(0,sin(tau*v+.56))));
      });
    }

    // The tail passes under both folds and leans away from the sweatshirt.
    const tail = (u, v) => stitch(9 * v, 12 * u + .25);
    g.surface(96, 72, (u, v) => {
      const a = tau * u, h = .0035 * (tail(u, v) - .4);
      const cap = sin(.5 * PI * min(1, v * 14, (1 - v) * 14));
      const dx = (.084 + h) * sin(a) * (1 + .30 * cos(a) ** 2) * cap;
      return [
        .306 - .084 * v - .054 * v * v + dx,
        .356 + .28 * v + .26 * dx,
        .266 + .048 * sin(PI * v) - .047 * v * v +
          (.043 + h) * cos(a) * (1 + .23 * sin(a) ** 2) * cap - .19 * dx
      ];
    }, (u, v) => yarn(.44 + .53 * tail(u, v) - .39 * max(0, min(1, 4 * v - 2))));

    // Soft, uneven fringe with rounded ends and a slight twist in each strand.
    for (let j = -2; j <= 2; j++) {
      const length = .103 + .008 * cos(j * 2.6 + .8);
      g.surface(12, 16, (u, v) => {
        const a = tau * u, d = 1 - v;
        const r = (.018 + .0012 * sin(2 * a + 11 * v + j)) *
          sin(.5 * PI * min(1, v * 5, d * 5));
        return [
          .3 + .034 * j + (.02 + .005 * j) * d + r * sin(a),
          .384 + .009 * j - length * d,
          .27 - .006 * j + .006 * sin(4 * d + j) + r * cos(a)
        ];
      }, (u, v) => yarn(.55 + .16 * sin(2 * tau * u + 11 * v + j) - .25 * v));
    }
  });
};
