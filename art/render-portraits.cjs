// Usage: node art/render-portraits.cjs <game-source-directory>
// Requires Node.js and Playwright with Chromium. Set CHROME_PATH to use a local Chrome executable.
// All meshes and shaders come from the supplied source directory. No image files are read.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

async function main() {
  if (!process.argv[2]) throw new Error('Expected a source directory containing geometry.js and vendor/.');
  const source = path.resolve(process.argv[2]);
  const files = [
    'vendor/playcanvas.min.js', 'geometry.js', 'plush.js', 'plush-eyes.js',
    'bunny.js', 'cocoa-scarf.js', 'cocoa-outfit.js', 'cocoa.js', 'duck.js', 'kitten.js', 'winter.js'
  ];
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    args: ['--disable-background-networking', '--disable-breakpad', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  });
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 512, height: 512 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setContent('<!doctype html><canvas width="512" height="512"></canvas>');
    for (const file of files) await page.addScriptTag({path: path.join(source, file)});
    const result = await page.evaluate(async () => {
      const canvas = document.querySelector('canvas');
      const app = new pc.Application(canvas, {
        graphicsDeviceOptions: { alpha: true, antialias: true, preferWebGl2: true }
      });
      const ent = (name, parent = app.root) => {
        const entity = new pc.Entity(name);
        parent.addChild(entity);
        return entity;
      };
      const camera = ent('camera');
      camera.addComponent('camera', {
        projection: pc.PROJECTION_ORTHOGRAPHIC,
        clearColor: new pc.Color(0, 0, 0, 0),
        nearClip: 1, farClip: 80
      });
      camera.camera.toneMapping = pc.TONEMAP_LINEAR;
      camera.camera.gammaCorrection = pc.GAMMA_SRGB;
      app.autoRender = false;
      app.start();
      const atlas = document.createElement('canvas');
      atlas.width = 1536;
      atlas.height = 1024;
      const ctx = atlas.getContext('2d', { willReadFrequently: true });
      // The order matches faces.js. The lens and aim leave room for ears, hats and wings.
      const cast = [
        ['奶糖', makeBunny,   .761, 1.007],
        ['可可', makeCocoa,   .708, .873],
        ['蛋黄', makeDuck,    .723, .926],
        ['橘子', makeKitten,  .703, .891],
        ['团子', makePanda,   .669, .909],
        ['小冰', makePenguin, .755, .970]
      ];
      const stats = [];
      for (const [i, [name, create, height, mid]] of cast.entries()) {
        const holder = ent(name);
        const model = create(ent, holder, app.graphicsDevice);
        model.animate(4.64, { close: true, kind: 'special', time: 2, gazeX: 0, gazeY: 0, walk: 0, talk: 0 });
        camera.camera.orthoHeight = height;
        camera.setPosition(0, mid + 2.14, 16);
        camera.lookAt(0, mid, 0);
        const x = i % 3 * 512, y = Math.floor(i / 3) * 512;
        await new Promise(resolve => {
          app.once('postrender', () => {
            ctx.drawImage(canvas, x, y);
            resolve();
          });
          app.renderNextFrame = true;
        });
        holder.enabled = false;
        const pixels = ctx.getImageData(x, y, 512, 512).data;
        let left = 512, right = 512, top = 512, ink = 0;
        for (let j = 0; j < 512 * 512; j++) {
          if (pixels[4 * j + 3] < 32) continue;
          ink++;
          left = Math.min(left, j % 512);
          right = Math.min(right, 511 - j % 512);
          top = Math.min(top, Math.floor(j / 512));
        }
        if (ink < 70000) throw new Error(name + ' missing model');
        stats.push({name, left, right, top, ink});
      }
      const data = atlas.toDataURL('image/png');
      app.destroy();
      return {stats, data};
    });
    if (errors.length) throw new Error(errors.join('\n'));
    console.table(result.stats);
    if (result.stats.some(row => Math.min(row.left, row.top, row.right) < 3)) {
      throw new Error('The camera crops a portrait. Review the reported margins.');
    }
    fs.writeFileSync(path.join(__dirname, 'neighbors.png'), Buffer.from(result.data.split(',')[1], 'base64'));
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
