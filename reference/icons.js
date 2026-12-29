// Floating Mart • hand-drawn, self-contained SVG sprites
(() => {
  let serial = 0;
  const group = (tf, body) => `<g transform="${tf}">${body}</g>`;
  const ink = (fill, stroke, w) => `fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${w}"` : ''}`;
  const p = (d, fill, stroke, w=2) => `<path d="${d}" ${ink(fill,stroke,w)}/>`;
  const line = (d, stroke, w=2) => p(d,'none',stroke,w);
  const oval = (x, y, rx, ry, fill, stroke, w=2) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(fill,stroke,w)}/>`;
  const box = (x,y,width,height,r,fill,stroke,w=2) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" ${ink(fill,stroke,w)}/>`;
  const star = (x,y,r,fill,stroke) => group(`translate(${x} ${y}) scale(${r/20})`,
    p('M-3-18Q0-23 3-18L8-10 18-8Q23-7 20-3L13 5 14 15Q15 20 10 19L0 14 -10 19Q-15 21-14 15L-13 5 -20-3Q-24-7-18-8L-8-10Z',fill,stroke,2.4));
  const glint = (x,y,r) => group(`translate(${x} ${y}) scale(${r/8})`,
    p('M0-9Q1-1 8 0Q1 1 0 9Q-1 1-8 0Q-1-1 0-9','#fffde7'));
  const shine = '#fffcf0';
  globalThis.art = (name, size=48) => {
    let defs = '', id = 0;
    const prefix = 'fmart' + ++serial + 'g';
    const grad = (...colors) => {
      const key = prefix + ++id;
      const radial = colors[0] === '*';
      if (radial) colors.shift();
      const type = radial ? 'radialGradient' : 'linearGradient';
      const axis = radial ? 'cx="35%" cy="21%" r="81%"' : 'x1="45%" y1="0%" x2="55%" y2="100%"';
      const stops = colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('');
      defs += `<${type} id="${key}" ${axis}>${stops}</${type}>`;
      return `url(#${key})`;
    };
    const gold = () => grad('*','#fff6a9','#ffe65c','#ffb629','#f98917');
    const red = () => grad('*','#ff9173','#ff564e','#ec3946','#ca3542');
    const mint = () => grad('#91f6ba','#42dba2','#13af8d');
    const blue = () => grad('#abedff','#64c7fc','#3385de');
    const awning = () => Array.from({length:5},(_,i)=>group(`translate(${7+i*12} 0)`,
      p('M0 29V33A6 6 0 0 0 12 33V29Z',i%2 ? '#ffecc3':'#c84238'))).join('');
    const cloud = () => p('M21 61C1 61-1 37 16 34C19 12 49 8 57 31C77 29 84 57 65 61C54 64 33 63 21 61Z',
      grad('#ffffff','#fffef8','#def4ff','#97c8ee'),'#69a6cb',2.6) +
      line('M12 45Q12 40 18 39M23 33Q27 20 40 22','#fff',4);
    const sun = () => Array.from({length:8},(_,i)=>group(`rotate(${45*i} 40 40)`,
      box(36,2,8,13,4,'#ffbd34','#ed8e1b',1.6))).join('') +
      oval(40,40,22,22,gold(),'#ee8e13',2.8)+line('M25 37Q27 26 37 25','#fffada',4)+
      oval(44,25,2,2,'#fffada');
    let body = '';
    switch (name) {
      case 'buy': {
        body = p('M12 37Q7 24 18 16Q24 4 35 15L43 25Q51 19 62 25Q71 31 66 43Z',mint(),'#278459',2.2)+
          group('rotate(17 55 24)',box(46,3,19,48,10,grad('*','#ffdd76','#ffb33c','#e78322'),'#b16122',2.5)+
          line('M49 13L55 17M48 23L55 27','#fff7b5',3.6))+
          oval(25,31,14,15,red(),'#b14337',2.5)+line('M18 27Q20 22 23 23','#ffc7a4',3)+
          p('M25 17Q13 17 12 8Q25 6 25 17',mint(),'#268951',2)+
          p('M8 40L14 66Q15 72 22 72H58Q65 72 66 66L72 40Z',grad('#ffe49a','#f8b24d','#cd6d31'),'#925229',2.6)+
          line('M13 51H66M15 62H64M24 45L27 69M39 45V70M56 45L53 69','#bc672f',3.3)+
          line('M18 54H22M31 54H35M44 54H49M58 54H61M19 65H23M31 65H35M44 65H48M57 65H60','#ffdf9c',2.7)+
          box(4,34,72,12,5,grad('#ffdf90','#f69f3c'),'#955327',2.6)+
          line('M10 38H66','#fff2bd',2.5)+
          line('M35 40L19 12M45 40L61 12','#704427',9.5)+
          line('M35 40L19 12M45 40L61 12','#de8440',5)+
          oval(35,40,3,3,'#ffe7af')+oval(45,40,3,3,'#ffe7af');
        break;
      }
      case 'price': {
        body = group('translate(0 -1) rotate(36 40 41)',
          box(35,0,12,25,6,'none','#c27930',4)+
          p('M35 10H46Q50 10 53 13L65 28Q67 30 67 35V66Q67 73 60 73H23Q16 73 16 66V34Q16 31 19 27L30 13Q32 10 35 10Z',
            '#139d82','#1d786e',2.5)+
          p('M33 9H45Q48 9 51 12L62 26Q65 30 64 34V62Q64 69 58 69H21Q14 69 14 62V32Q14 29 17 25L29 12Q31 9 33 9Z',
            mint(),'#1b8972',2.1)+
          line('M18 46V32L30 16M19 52V55','#ceffcd',3.2)+
          oval(39,21,6,6,'#246755','#fff4b9',3)+line('M38 21Q33 2 40 2Q45 1 46 6','#9a562d',5)+
          line('M38 21Q33 2 40 2Q45 1 46 6','#ffcf69',2.7)+
          group('rotate(-17 39 47)',star(39,49,16,'#309975')+star(39,46,16,gold(),'#d58b20')+line('M30 43L36 42 39 36','#fffac9',2.6)));
        break;
      }
      case 'upgrade': {
        body = box(9,24,56,44,4,grad('#e99b55','#ffe9ac','#ffc679'),'#935535',2.6)+
          box(14,39,19,28,2,blue(),'#97592f',2.5)+box(37,39,23,20,2,blue(),'#97592f',2.5)+
          line('M17 56L29 44M22 57L28 51M41 55L53 43','#c7faff',2.2)+oval(29,56,1.8,1.8,shine)+
          box(5,65,64,6,2,'#ebae64','#a46032',2)+
          p('M7 30L16 12Q17 9 22 9H52Q57 9 58 12L67 30V34Q61 44 55 36Q49 44 43 36Q37 44 31 36Q25 44 19 36Q13 44 7 35Z',red(),'#a63e30',3)+awning()+
          p('M19 29L24 10H33L31 29ZM43 29L41 10H50L55 29Z',grad('#fffddf','#ffefcc'))+
          line('M19 13H55','#ffbd9e',2.7)+
          p('M39 54L55 36Q58 33 61 36L76 54Q79 59 74 59H67V71Q67 75 63 75H52Q48 75 48 71V59H41Q36 59 39 54Z',
            gold(),'#a96319',2.6)+line('M45 54L58 40 63 46','#fffecb',3.3);
        break;
      }
      case 'book':
        body=group('rotate(-10 40 40)',
          box(12,12,56,62,8,grad('#277bb6','#2456a3'),'#274c7d',2.5)+
          box(17,44,48,26,4,grad('#fff6ca','#fffbdf','#f8da9b'),'#275d8e',2.5)+
          line('M23 66H62','#dfaf65',1.7)+
          p('M47 59H58V76L52 71L47 75Z',red(),'#a6462e',1.7)+
          p('M12 66V15Q12 6 22 6H61Q67 6 67 13V55Q67 61 61 61H21Q15 61 12 66Z',blue(),'#23528b',2.6)+
          p('M14 61V14Q14 8 23 8V59Q17 59 14 61Z','#387cc0')+
          line('M18 48V16Q18 11 23 11H59','#abeaff',2.5)+
          box(29,20,30,23,4,grad('#fffef6','#fff4c9'),'#30699c',2)+
          line('M35 28H53M35 35H46','#5c93c1',3.4));
        break;
      case 'sun': body = sun();break;
      case 'cloud': body = group('translate(10 -1) scale(.72)',sun()) + group('translate(0 7)',cloud());break;
      case 'rain':
        body=group('translate(0 -10)',cloud())+line('M21 59L16 68M42 62L36 74M62 59L57 68','#2f8bca',7)+
          line('M21 58L17 65M42 61L37 71M62 58L58 65','#75e4ff',3.8);
        break;
      case 'wind':
        body=line('M11 22H29Q41 22 41 15T30 12M6 35H60Q73 35 73 25T59 20M16 47H31Q45 47 42 59T28 60','#53bace',6)+
          p('M48 60Q48 43 73 42Q76 69 55 66Z',grad('#d4fd7e','#8fd953','#32b370'),'#2f9263',2.8)+line('M46 72L63 54','#3c9759',3.3);
        break;
      case 'coin':
        body=oval(40,43,35.5,34.5,'#eda11a','#be6e10',3.2)+oval(40,37,35,34,grad('#fffbc4','#ffdf52','#ffc428'),'#d8870e',2.6)+
          oval(40,37,26,25,grad('#f9a21c','#ffc327','#ffd349'),'#d98615',2.4)+
          line('M12 33A28 28 0 0 1 36 9M42 9L47 10','#fffdeb',4.3)+
          star(40,40,20,'#da7b10') + star(40,36,20,grad('#fffede','#ffec85','#ffda48'),'#ee921b')+
          line('M26 32L34 31 39 22','#fff',2.9)+glint(64,56,7);
        break;
      case 'heart':
        body=p('M40 72C35 71 4 51 4 29C4 9 24 1 40 18C56 1 76 9 76 29C76 51 45 71 40 72Z',grad('*','#ffad97','#ff6c6c','#f73d56','#d52d48'),'#bb3441',3.4)+
          line('M13 29Q14 16 26 17','#fff0d8',5.5)+oval(14,37,2.5,2.5,'#ffceb5')+line('M50 22Q55 16 61 18','#ffb39a',3.2);
        break;
      case 'bell':
        body=group('rotate(16 40 40)',
          oval(40,13,8,9,'none','#bc701c',6)+oval(40,13,8,9,'none','#ffcb44',2.7)+
          p('M14 52C21 45 15 16 40 16C65 16 59 45 66 52Z',gold(),'#b7661d',2.6)+
          line('M27 38Q28 24 38 24','#fffada',4.3)+oval(27,45,2,2,shine)+
          p('M15 48Q40 43 65 48C67 51 73 52 73 58Q73 67 40 67Q7 67 7 58Q7 53 15 48Z',
            grad('#ffe888','#ffb220','#f09b1e'),'#ad5a13',2.7)+
          line('M14 55Q32 50 52 52','#fff9be',2.8)+oval(40,62,28,5,'#a55225')+
          oval(40,66,9,8,gold(),'#9f5221',2.4)+oval(37,64,2.3,1.8,shine));
        break;
      case 'bag':
        body=group('rotate(-7 40 40)',
          line('M34 30V19C34 1 58 1 58 19V27','#a45828',5.5)+
          p('M14 24L60 21L69 27L71 67Q71 70 67 70L20 73L10 67Z',grad('#d89548','#ac5328'),'#965024',2.7)+
          p('M14 24L55 22L60 68L68 69L20 72L11 66Z','#ae5427')+
          p('M14 24L55 22L57 71L14 73Q9 73 9 68Z',grad('#fff3b6','#ffc565','#ee9134'),'#99562b',2.6)+
          line('M15 63L19 29L50 27','#ffedab',3.3)+
          line('M23 34V19C23 1 46 1 46 19V32','#9b5730',6.4)+
          line('M23 32V19C23 1 46 1 46 19V31','#ffd88f',2.8)+
          star(34,52,13,shine,'#d48940'));
        break;
      case 'trophy':
        body=line('M23 17H6Q8 42 27 41M57 17H74Q72 42 53 41','#b26716',8)+
          line('M23 17H6Q8 42 27 41M57 17H74Q72 42 53 41','#ffdc4c',4)+
          p('M34 43Q39 56 26 61V67H54V61Q41 56 46 43Z',gold(),'#a4581a',2.3)+
          p('M16 10Q16 49 40 49Q64 49 64 10Z',gold(),'#c17617',2.5)+
          line('M22 14Q22 30 29 38','#fff4a3',3.5)+
          star(40,28,13,'#fffdd6','#e89318')+
          box(13,6,54,9,4,grad('#fffac2','#ffcd35'),'#bf721a',2.4)+
          box(17,61,46,14,4,grad('#d5854f','#8f4b2d'),'#683d26',2.8)+
          box(29,64,22,8,2,grad('#fffa8e','#ffb02b'))+
          glint(61,15,7);
        break;
      case 'cat': {
        const ear=p('M9 42Q4 19 10 10Q16 5 33 24Z',grad('#ffe7ab','#f0a455'),'#865234',2.6)+
          p('M13 33Q11 20 14 17Q16 15 25 26Z','#ef9676');
        const eye=oval(26,45,3.8,5.3,'#593728')+oval(25,43,1.4,1.5,shine)+
          oval(19,53,5.7,3.2,'#ffa491');
        const mirror=s=>group('translate(80 0) scale(-1 1)',s);
        body=ear+mirror(ear)+
          p('M6 45Q10 17 40 17Q70 17 74 45Q79 72 40 72Q1 72 6 45Z',grad('*','#fffef2','#fff2cf','#ffdfa2'),'#855131',2.8)+
          oval(40,56,15,10,'#fff8df')+
          line('M9 37L14 39M7 44L12 45M71 37L66 39M73 44L68 45','#e49859',3.6)+
          eye+mirror(eye)+
          line('M32 54Q36 59 40 53Q44 59 48 54','#75452d',2.3)+
          p('M36 49Q40 47 44 49Q44 52 40 53Q36 52 36 49','#72422c')+
          group('rotate(-5 40 20)',oval(40,6,5,3,'#047760')+
            p('M16 24Q18 6 40 6Q62 6 64 24Z',mint(),'#167765',2.1)+
            line('M24 16L31 11','#cbffd2',2.8)+
            p('M16 24Q40 18 64 24Q61 35 40 30Q19 35 16 24Z',grad('#44d9ad','#129e85'),'#167765',2.2)+
            star(40,15,6,shine));
        break;
      }
      case 'p0': {
        const berry = p('M29 44C22 37 14 44 18 52C20 57 25 61 29 61S43 52 40 46Q38 39 29 44Z',red(),'#ce3a44',1.4) +
          p('M29 43Q23 39 21 42L26 45Q21 46 22 48L29 46 34 49 33 45 38 43Q35 40 31 42L30 38Q28 37 29 43','#32b87e','#28936b',1) +
          line('M22 50l1 1M28 49l.4 1M34 51l-.3.7M27 55l.6.7M31 55l-.2.9','#fff4aa',1.7);
        body = group('rotate(-8 40 40)',
          p('M15 74Q10 74 10 70V25L21 12V7Q21 4 24 4H56Q59 4 59 7V13L66 23V66Q66 70 63 70L48 74Z',
            grad('#ffbdc3','#ff9faf','#f5708f'),'#ad435d',2.5) +
          p('M48 26L59 14L65 23V68L48 73Z',grad('#ef6d84','#e45071','#bc415e')) +
          p('M49 25L56 17L61 23Z','#af4053') +
          p('M11 25L22 13H58L48 25Z',grad('#fffefa','#ffe7da')) +
          p('M11 26H48V33Q45 34 41 32Q36 30 31 34Q26 38 21 34Q18 31 11 34Z',shine) +
          p('M48 26L65 23V31L48 33Z','#ffc4bf') +
          p('M11 62Q17 58 23 62T35 63Q43 59 48 61V72H14Q11 72 11 69Z',grad('#fffefa','#ffddd6')) +
          p('M48 61L65 58V67Q65 69 61 69L48 72Z','#ecaaa9') +
          line('M14 38V56M24 8H54','#ffd7d2',2.6) +
          line('M11 26H48L64 23M21 13H58L48 26V72','#bc465d',1.7) +
          line('M54 40L60 39M54 44L60 43M54 48L59 47','#ffa1a9',1.7) +
          berry+glint(40,37,3)+oval(19,39,1.5,1.5,shine));
        break;
      }
      case 'p1': {
        const seams='M7 40Q30 50 37 66M13 26Q45 40 55 63M25 16Q59 27 69 53M45 12Q65 17 74 39M5 49Q8 23 38 12M13 59Q22 25 58 17M29 66Q36 37 70 28M48 66Q55 50 75 43';
        body = group('rotate(-7 40 40)',
          p('M4 43C1 69 38 77 63 64Q78 56 75 43Z',grad('#f49736','#d66522'),'#ab521f',2.8) +
          p('M5 46C2 41 6 36 8 33Q8 27 14 24Q17 18 23 17Q27 12 34 12Q40 9 46 12Q53 11 59 17Q67 18 69 26Q75 30 74 37Q79 43 74 50Q71 56 65 58Q62 64 53 64Q46 68 38 66Q28 68 22 63Q12 62 10 56Q4 54 5 46Z',
            grad('*','#ffefa7','#ffda63','#ffb337','#f78a22'),'#c76b22',2.3) +
          group('translate(0 2)',line(seams,'#ffe48a',3.2)) + line(seams,'#d77b21',2.5) +
          line('M14 40Q14 35 18 32M28 25Q31 20 36 19M34 41L40 35M51 25L54 23','#fffbd2',3.6) +
          oval(28,35,1.5,1.5,shine) + oval(46,50,1.8,1.8,'#fff7ab'));
        break;
      }
      case 'p2': {
        body = group('rotate(9 40 40)',
          p('M30 10H50V19C50 28 60 26 61 38V66Q61 75 52 75H28Q19 75 19 66V38C19 26 30 27 30 19Z',
            grad('#a0fcfb','#90f6fa','#26c2d8','#008bbf'),'#157694',2.5) +
          p('M22 36Q30 34 40 36T58 35V67Q58 72 52 72H29Q22 72 22 66Z',grad('#46e1ee','#27c9e1','#22b3d4')) +
          line('M25 36Q26 32 30 29T35 18M25 64V66Q25 69 29 69','#e3ffff',3.6) +
          box(27,4,26,10,3,grad('#ff9b89','#ff5975','#d3385e'),'#ac415d',2.3) +
          line('M31 7H48M33 10V12M40 10V12M47 10V12','#ffd5c2',2) +
          p('M19 39Q39 43 61 39V60Q42 65 19 60Z',grad('#fff2ca','#fffde8','#ffe9af'),'#bf996b',1.3) +
          p('M40 43Q28 39 29 51Q29 56 40 60Q53 56 52 48Q51 41 44 42Z',
            grad('*','#ffe6bf','#ff9c86','#ff6376'),'#ce5360',1.4) +
          p('M39 43Q36 35 29 36Q29 43 39 43M40 43Q44 34 51 36Q51 42 40 43',mint(),'#118f6c',1.2) +
          line('M41 43Q45 47 42 50','#ee6a72',1.5)+oval(35,47,2.5,2,shine)+
          glint(45,27,3.4)+oval(51,32,1.6,1.6,shine)+oval(46,67,1.6,1.6,shine));
        break;
      }
      case 'p3': {
        body = group('rotate(7 40 40)',
          p('M6 49L24 19C31 7 46 6 54 17Q71 39 76 53Q80 69 63 70L17 71Q-2 70 6 49Z',
            grad('#fffbdd','#fae8bf','#dfaf79'),'#a36c4d',2.6) +
          p('M6 49L25 20Q36 3 49 19L67 49Q75 65 60 67H16Q0 66 6 49Z',
            grad('*','#fffffe','#fffeef','#fff2ca'),'#e2c39c',1.8) +
          line('M18 39L16 43M28 28L31 25M47 31L50 34M13 52V55M58 43L61 47M23 46L26 43M54 55L56 59','#eed9aa',3.4) +
          line('M25 34L28 32M33 22L35 21M39 31L42 32M49 24L50 26M32 39L35 37M52 37L54 39','#9c7846',2.7) +
          p('M23 68V49Q23 43 28 43H46Q50 43 50 47L52 70H25Q23 70 23 68Z',grad('#497169','#26464b','#1e303d'),'#222f35',2.2) +
          line('M28 58V50Q28 47 32 47H43','#75988b',2.8) +
          line('M34 63L40 54M42 62L45 57','#476056',2.3));
        break;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${body}</svg>`;
  };
})();
