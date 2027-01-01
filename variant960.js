// Fisher Random (Chess960) with the same methods the site uses from chess.js. Rules: chessops (GPL-3.0+)
import {Chess as Std} from 'https://cdn.jsdelivr.net/npm/chess.js@1.0.0/+esm';
import {Chess as Pos,fen,san,parseSquare,makeSquare,roleToChar,charToRole} from 'https://cdn.jsdelivr.net/npm/chessops@0.15.1/+esm';
export function fen960(){
  const r=Array(8).fill(''),free=()=>[...r.keys()].filter(i=>!r[i]),any=a=>a[Math.random()*a.length|0];
  r[any([0,2,4,6])]='b';r[any([1,3,5,7])]='b';
  for(const p of 'qnn')r[any(free())]=p;
  free().forEach((i,n)=>r[i]='rkr'[n]);
  const b=r.join('');return `${b}/pppppppp/8/8/8/8/PPPPPPPP/${b.toUpperCase()} w KQkq - 0 1`;
}
class Game960{
  constructor(start){this.start=start;this.reset()}
  reset(){this.pos=Pos.fromSetup(fen.parseFen(this.start).unwrap()).unwrap();this.h=[];this.past=[]}
  turn(){return this.pos.turn[0]}
  fen(){return fen.makeFen(this.pos.toSetup())}
  get(s){const p=this.pos.board.get(parseSquare(s));return p?{type:roleToChar(p.role),color:p.color[0],square:s}:null}
  board(){return [...Array(8)].map((_,y)=>[...'abcdefgh'].map(f=>this.get(f+(8-y))))}
  castleTo(from,rook){return (rook[0]>from[0]?'g':'c')+from[1]}
  moves({square}={}){
    const out=[];
    for(let i=0;i<64;i++){
      const from=makeSquare(i),p=this.get(from);
      if(!p||p.color!==this.turn()||(square&&square!==from))continue;
      for(const d of this.pos.dests(i)){
        const to=makeSquare(d),t=this.get(to);out.push({from,to});
        if(p.type==='k'&&t?.color===p.color){const k=this.castleTo(from,to);if(Math.abs(k.charCodeAt(0)-from.charCodeAt(0))>1)out.push({from,to:k})}
      }
    }
    return out;
  }
  move(x){
    let m;
    if(typeof x==='string')m=san.parseSan(this.pos,x);
    else{
      const from=parseSquare(x.from),p=this.get(x.from);let to=parseSquare(x.to);
      // king moved two or more squares sideways: castle with the rook on that side
      if(p?.type==='k'&&!this.pos.dests(from).has(to)&&x.from[1]===x.to[1])
        for(const d of this.pos.dests(from)){const s=makeSquare(d);if(this.get(s)?.color===p.color&&this.castleTo(x.from,s)===x.to)to=d}
      m={from,to};
      if(p?.type==='p'&&/[18]$/.test(x.to))m.promotion=charToRole(x.promotion||'q');
    }
    if(!m||!this.pos.isLegal(m))throw new Error('Illegal move');
    const from=makeSquare(m.from),target=makeSquare(m.to),p=this.get(from),t=this.get(target),castle=p.type==='k'&&t?.color===p.color;
    const ep=p.type==='p'&&from[0]!==target[0]&&!t;
    const e={from,to:castle?this.castleTo(from,target):target,color:p.color,piece:p.type,captured:castle?undefined:ep?'p':t?.type,promotion:m.promotion&&roleToChar(m.promotion),flags:castle?(target[0]>from[0]?'k':'q'):'',before:this.fen()};
    this.past.push(this.pos.clone());e.san=san.makeSanAndPlay(this.pos,m);e.after=this.fen();this.h.push(e);return e;
  }
  undo(){if(!this.h.length)return null;this.pos=this.past.pop();return this.h.pop()}
  history(o){return o?.verbose?[...this.h]:this.h.map(e=>e.san)}
  inCheck(){return this.pos.isCheck()}
  isCheckmate(){return this.pos.isCheckmate()}
  isDraw(){
    const key=f=>f.split(' ').slice(0,4).join(' '),now=key(this.fen());
    return this.pos.isStalemate()||this.pos.isInsufficientMaterial()||this.pos.halfmoves>=100||this.h.filter(e=>key(e.before)===now).length>=2;
  }
  isGameOver(){return this.isCheckmate()||this.isDraw()}
  pgn(){return this.h.map((e,i)=>(i%2?'':`${i/2+1}. `)+e.san).join(' ')}
  loadPgn(s){this.reset();s.replace(/\d+\.+/g,' ').split(/\s+/).filter(Boolean).forEach(m=>this.move(m))}
}
export const newGame=start=>start?new Game960(start):new Std();
