import fs from 'node:fs';
let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const j=(a)=>(rnd()-.5)*2*a;
// smooth path through jittered points (Catmull-Rom -> bezier)
function smooth(p){let d=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
 d+=` C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}return d}
const out=[];
const FILLS=[];
function stroke(pts,{c='#1b1b1b',w=5,rough=1.1,pass=2,fill='none'}={}){for(let k=0;k<pass;k++){const q=pts.map(([x,y])=>[x+j(rough),y+j(rough)]);out.push(`<path d="${smooth(q)}" stroke="${c}" stroke-width="${w-(k?1.6:0)}" fill="${k?'none':fill}" stroke-linecap="round" stroke-linejoin="round" opacity="${k?.75:1}"/>`)}}
function line(x1,y1,x2,y2,o){const n=Math.max(3,Math.round(Math.hypot(x2-x1,y2-y1)/60));const p=[];for(let i=0;i<=n;i++)p.push([x1+(x2-x1)*i/n,y1+(y2-y1)*i/n]);stroke(p,o)}
function ellipse(cx,cy,rx,ry,o={},start=0,sweep=Math.PI*2.12){const n=22,p=[];const a0=start+j(.3);for(let i=0;i<=n;i++){const a=a0+sweep*i/n;const r=1+(i/n)*0.04;p.push([cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r])}stroke(p,o)}
function rect(x,y,w,h,o){const p=[[x,y],[x+w/2,y+j(2)],[x+w,y],[x+w+j(3),y+h/2],[x+w,y+h],[x+w/2,y+h+j(2)],[x,y+h],[x+j(3),y+h/2],[x+j(2),y-4]];stroke(p,o)}
function arrow(pts,o={}){stroke(pts,o);const [x1,y1]=pts[pts.length-2],[x2,y2]=pts[pts.length-1];const a=Math.atan2(y2-y1,x2-x1);const L=26;for(const s of [-1,1]){line(x2,y2,x2-Math.cos(a+s*.5)*L,y2-Math.sin(a+s*.5)*L,{...o,pass:1})}}
const text=(x,y,t,size,fill='#1b1b1b',w='bold',anchor='start',rot=0)=>out.push(`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${w==='bold'?'700':'500'}" text-anchor="${anchor}" transform="rotate(${rot} ${x} ${y})" font-family="${w==='bold'?"'Chalkboard SE','Marker Felt',sans-serif":"'Avenir Next','Helvetica Neue',Arial,sans-serif"}">${t}</text>`);
const OR='#E66231',BL='#1f5fd6',GR='#17803d',PU='#7a3ad1',K='#1b1b1b',G='#8a8a8a';
const html=(w,h)=>`<!doctype html><meta charset=utf-8><body style="margin:0;background:#fffef9"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#fffef9"/>${out.join('')}</svg>`;
const logoTag=(w,h)=>`<image href="/Users/Apple/Desktop/tiko-note/seo-batch/images/logo.webp" x="${w-210}" y="${h-62}" width="40" height="40"/>`;
export {out,stroke,line,ellipse,rect,arrow,text,OR,BL,GR,PU,K,G,html,logoTag,j,fs};
