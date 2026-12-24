/* 안내글 줄바꿈: 문장이 두 개 이상인 문단은 문장을 한 덩어리로 묶어, 되도록 문장 사이에서 줄이 바뀌게 합니다.
   한 문장이 한 줄보다 길면 그 안에서는 평소처럼 줄이 바뀝니다. */
(function(){
  const TARGET='p, .g-box span';
  function wrap(el){
    if(el.children.length||el.closest('.cl-big-t, .leaflet-container'))return; // 글자만 있는 문단만 (줄 수 제한 카드는 제외)
    const text=el.textContent;
    if(text.includes('\n')&&getComputedStyle(el).whiteSpace.startsWith('pre'))return;
    const parts=text.trim().split(/(?<=[.?!])\s+/);
    if(parts.length<2)return;
    el.replaceChildren(...parts.flatMap((t,i)=>{
      const s=document.createElement('span');s.className='snt';s.textContent=t;
      return i?[' ',s]:[s];
    }));
  }
  const run=root=>{if(root.matches?.(TARGET))wrap(root);root.querySelectorAll?.(TARGET).forEach(wrap)};
  run(document.body);
  new MutationObserver(list=>list.forEach(m=>{
    if(m.target.matches?.(TARGET))wrap(m.target); // 글자를 다시 넣은 문단
    m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.className!=='snt')run(n)});
  })).observe(document.body,{childList:true,subtree:true});
})();
