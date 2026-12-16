import { Chess } from "./vendor/chess.js";
const $ = id => document.getElementById(id);
const glyph = {wk:"♔",wq:"♕",wr:"♖",wb:"♗",wn:"♘",wp:"♙",bk:"♚",bq:"♛",br:"♜",bb:"♝",bn:"♞",bp:"♟"};
let game = new Chess(), selected = null, worker = null, ready = false, currentFen = game.fen(), lastMove = null;
const files = "abcdefgh";
function render(){
  const board=$("board"); board.className="board"; board.innerHTML="";
  const rows=game.board();
  rows.forEach((row,r)=>row.forEach((piece,c)=>{
    const sq=files[c]+(8-r), el=document.createElement("button");
    el.className="square "+((r+c)%2?"dark":"light")+(selected===sq?" selected":"")+(lastMove&&(lastMove.from===sq||lastMove.to===sq)?" last":"");
    el.type="button";el.textContent=piece?glyph[piece.color+piece.type]:"";el.setAttribute("aria-label",sq);
    el.addEventListener("click",()=>onSquare(sq));board.append(el);
  }));
  $("turnLabel").textContent=game.isGameOver()?"Game finished":(game.turn()==="w"?"White":"Black")+" to move";
  $("fenInput").value=game.fen();
}
function onSquare(sq){
  const piece=game.get(sq);
  if(selected){try{const move=game.move({from:selected,to:sq,promotion:"q"});if(move){lastMove=move;selected=null;render();return;}}catch{}}
  selected=piece&&piece.color===game.turn()?sq:null;render();
}
function uciToMove(uci){return {from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]};}
function pretty(move){if(!move)return "No legal move";const san=game.move(uciToMove(move),{strict:false});if(!san)return move;game.undo();return san.san+" · "+(san.piece==="r"?"Rook":san.piece==="n"?"Knight":san.piece==="b"?"Bishop":san.piece==="q"?"Queen":san.piece==="k"?"King":"Pawn")+" to "+move.slice(2,4);}
function initEngine(){
  if(worker)return;
  try{
    worker=new Worker(chrome.runtime.getURL("engine/stockfish-19-lite-single.js"));
    worker.onmessage=e=>handleEngine(String(e.data));
    worker.postMessage("uci");
  }catch(err){$("engineState").textContent="ENGINE ERROR";$("pageStatus").textContent=err.message;}
}
function handleEngine(line){
  if(line==="uciok"){worker.postMessage("setoption name UCI_LimitStrength value true");worker.postMessage("setoption name UCI_Elo value "+$("elo").value);worker.postMessage("isready");return;}
  if(line==="readyok"){ready=true;$("engineState").textContent="ENGINE READY";return;}
  const d=line.match(/\bdepth (\d+)/);if(d)$("depth").textContent=d[1];
  const cp=line.match(/\bscore cp (-?\d+)/),mate=line.match(/\bscore mate (-?\d+)/);
  if(cp)$("evaluation").textContent=(Number(cp[1])/100).toFixed(2);
  if(mate)$("evaluation").textContent="M"+mate[1];
  const pv=line.match(/\bpv ((?:[a-h][1-8]){2}[qrbn]?)/);
  if(pv)$("bestLine").textContent="Line: "+pv[1].slice(0,2)+" → "+pv[1].slice(2,4);
  const best=line.match(/\bbestmove ([a-h][1-8][a-h][1-8][qrbn]?)/);
  if(best){const uci=best[1];$("bestMove").textContent=uci.slice(0,2)+" → "+uci.slice(2,4)+(uci[4]?" = "+uci[4].toUpperCase():"");$("bestLine").textContent=pretty(uci);$("analyze").disabled=false;}
}
function analyze(){
  if(!worker){initEngine();setTimeout(analyze,500);return;}
  if(!ready){setTimeout(analyze,250);return;}
  $("analyze").disabled=true;$("bestMove").textContent="Calculating…";$("bestLine").textContent="Stockfish is thinking";
  worker.postMessage("stop");worker.postMessage("setoption name UCI_Elo value "+$("elo").value);
  worker.postMessage("position fen "+game.fen());worker.postMessage("go depth "+$("depthSelect").value);
}
$("elo").addEventListener("input",()=>{$("eloValue").textContent=$("elo").value+" Elo";});
$("analyze").addEventListener("click",analyze);
$("loadFen").addEventListener("click",()=>{try{game=new Chess($("fenInput").value.trim());selected=null;lastMove=null;render();$("pageStatus").textContent="Position loaded.";analyze();}catch{$("pageStatus").textContent="That FEN is invalid."; }});
$("resetBoard").addEventListener("click",()=>{game=new Chess();selected=null;lastMove=null;render();$("bestMove").textContent="Waiting for analysis…";$("evaluation").textContent="—";});
render();initEngine();
chrome.storage?.local.get(["studyFen","studyStatus"],data=>{
  if(data.studyFen){try{game=new Chess(data.studyFen);render();$("pageStatus").textContent=data.studyStatus||"Study position imported.";analyze();}catch{}}
});
chrome.runtime?.onMessage.addListener(msg=>{
  if(msg.type==="STUDY_POSITION"&&msg.fen){try{game=new Chess(msg.fen);render();$("pageStatus").textContent=msg.status||"Position imported from study page.";analyze();}catch{$("pageStatus").textContent="Page supplied an invalid FEN.";}}
});