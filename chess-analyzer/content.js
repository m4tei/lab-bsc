(() => {
  const allowed = location.hostname === "lichess.org"
    ? location.pathname.startsWith("/analysis")
    : location.pathname.startsWith("/analysis") || location.pathname.startsWith("/play/computer");
  if (!allowed) return;
  let lastFen = "";
  function readFen(){
    const board = document.querySelector("wc-chess-board, chess-board, [data-fen], [fen]");
    if(!board)return null;
    const fen = board.getAttribute("fen") || board.getAttribute("data-fen") || board.dataset?.fen;
    return fen && fen.split(/\s+/).length >= 4 ? fen : null;
  }
  function publish(){
    const fen=readFen(); if(!fen||fen===lastFen)return;
    lastFen=fen;
    const status="Position detected on a study/analysis page.";
    chrome.storage.local.set({studyFen:fen,studyStatus:status});
    chrome.runtime.sendMessage({type:"STUDY_POSITION",fen,status}).catch(()=>{});
  }
  const observer=new MutationObserver(publish);
  observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["fen","data-fen"]});
  publish();
  setInterval(publish,1500);
  console.info("[Stockfish Analyzer] Study-page reader active. Live human games are not supported.");
})();