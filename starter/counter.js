// 柜台顶面位于 y = 0，商品朝向 +Z。每件商品挂在独立的父节点上。
function createCounter(canvas) {
  const app = new pc.Application(canvas, { graphicsDeviceOptions: { alpha: true, antialias: true } });
  const node = (name, parent = app.root) => {
    const e = new pc.Entity(name);
    parent.addChild(e);
    return e;
  };
  const camera = node('相机');
  camera.addComponent('camera', {
    projection: pc.PROJECTION_ORTHOGRAPHIC,
    clearColor: new pc.Color(0, 0, 0, 0)
  });
  camera.setPosition(0, 4.6, 12);
  camera.lookAt(0, .4, 0);
  app.scene.ambientLight = new pc.Color(.77, .81, .88);
  const sun = node('日光');
  sun.addComponent('light', { type: 'directional', intensity: 1.06 });
  sun.setEulerAngles(48, -32, 0);

  const colors = new Map();
  function shape(parent, type, color, x, y, z, w, h, d) {
    if (!colors.has(color)) {
      const mat = new pc.StandardMaterial();
      mat.diffuse.fromString(color);
      mat.update();
      colors.set(color, mat);
    }
    const e = node(type, parent);
    e.addComponent('render', { type, material: colors.get(color) });
    e.setLocalScale(w, h, d);
    e.setLocalPosition(x, y, z);
    return e;
  }

  const table = node('展示台');
  shape(table, 'box', '#38a497', 0, -.5, 0, 7, .8, 1.7);
  shape(table, 'box', '#fff0b8', 0, -.1, 0, 7.3, .2, 2);
  shape(table, 'box', '#f1b15e', 0, -.77, .855, 7, .09, .03);
  const items = ['草莓牛奶', '菠萝包', '蜜桃汽水', '饭团'].map((name, i) => {
    const x = (i - 1.5) * 1.75;
    const group = node(name);
    group.setLocalPosition(x, 0, 0);
    shape(table, 'cylinder', '#d9a36a', x, .008, 0, 1.35, .015, 1.1);
    return group;
  });
  const [milk, bun, soda, rice] = items;
  shape(milk, 'box', '#ff829c', 0, .57, 0, .75, 1.1, .65);
  shape(milk, 'box', '#fff4e1', 0, 1.13, 0, .76, .13, .66);
  shape(milk, 'box', '#ffb5bc', 0, 1.25, 0, .74, .14, .1);
  shape(milk, 'sphere', '#fff4e1', 0, .62, .33, .49, .49, .04);
  shape(milk, 'sphere', '#e63149', 0, .61, .37, .3, .28, .06);
  shape(milk, 'sphere', '#3c9663', .06, .76, .38, .19, .085, .06);

  shape(bun, 'sphere', '#c56e29', 0, .28, 0, 1.18, .56, .96);
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      shape(bun, 'sphere', '#ffbc48', i * .32, .56 - .07 * (i*i + j*j), j * .27, .48, .47, .44);
    }
  }

  shape(soda, 'cylinder', '#54c9d8', 0, .48, 0, .65, .92, .65);
  shape(soda, 'sphere', '#54c9d8', 0, .94, 0, .65, .43, .65);
  shape(soda, 'cylinder', '#54c9d8', 0, 1.16, 0, .3, .33, .3);
  shape(soda, 'cylinder', '#ff806d', 0, 1.36, 0, .35, .13, .35);
  shape(soda, 'cylinder', '#ffe6bd', 0, .59, 0, .66, .43, .66);
  shape(soda, 'sphere', '#ff817a', 0, .59, .32, .3, .28, .05);

  shape(rice, 'sphere', '#fffcf2', 0, .45, 0, 1.2, .85, .81);
  shape(rice, 'sphere', '#fffcf2', 0, .73, 0, .84, .82, .7);
  shape(rice, 'box', '#2b514c', 0, .32, .36, .47, .58, .15);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    app.setCanvasResolution(pc.RESOLUTION_FIXED, Math.round(w * ratio), Math.round(h * ratio));
    camera.camera.orthoHeight = Math.max(1.85, 4 * h / w);
    app.renderNextFrame = true;
  }
  window.addEventListener('resize', resize);
  resize();
  app.autoRender = false;
  app.start();
  return index => {
    items.forEach((item, i) => {
      item.setLocalPosition((i - 1.5) * 1.75, i === index ? .19 : 0, 0);
    });
    app.renderNextFrame = true;
  };
}
