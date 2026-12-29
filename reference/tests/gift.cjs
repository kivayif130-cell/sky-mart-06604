'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../gift.js');
const game=globalThis.giftPuzzle;

function rotate(cells){
  const next=cells.map(([x,y])=>[-y,x]).sort(([x,y],[a,b])=>y-b||x-a);
  const [[ox,oy]]=next;
  return next.map(([x,y])=>[x-ox,y-oy])
}
for(const level of [0,1,2])test('a gift box has connected treats and a complete legal solution, level '+level,()=>{
  const variants=new Set();
  for(const seed of [...Array.from({length:256},(_,j)=>j),20261227,0xffffffff]){
    const board=game(seed,level);
    assert.deepEqual(game(seed,level),board);
    const {cols,rows,pieces,solution}=board;
    assert.equal(cols,level===2?5:4);
    assert.equal(rows,level===0?3:4);
    assert.equal(pieces.length,level+3);
    assert.equal(new Set(pieces.map(p=>p.sweet)).size,pieces.length);
    const filled=new Set();
    const layout=[];
    pieces.forEach(({shape},i)=>{
      assert.deepEqual(shape[0],[0,0]);
      assert.equal(shape.length,new Set(shape.map(String)).size);
      const reached=new Set(['0,0']);
      for(const key of reached){
        const [u,v]=key.split(',').map(Number);
        for(const [x,y] of shape)if(Math.abs(x-u)+Math.abs(y-v)===1)reached.add(x+','+y)
      }
      assert.equal(reached.size,shape.length);
      const {x,y,turns}=solution[i];
      assert(turns>=0&&turns<4);
      if(level===0)assert.equal(turns,0);
      for(let j=0;j<turns;j++)shape=rotate(shape);
      for(const [a,b] of shape){
        assert(x+a>=0&&x+a<cols&&y+b>=0&&y+b<rows);
        const k=(y+b)*cols+x+a;
        assert(!filled.has(k));filled.add(k);layout[k]=i
      }
    });
    assert.equal(filled.size,rows*cols);
    variants.add(layout.join(''))
  }
  assert(variants.size>=6)
})
