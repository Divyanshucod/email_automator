let lastSeen = "";

function extractEmail(node){
  const text = node.innerText;
  if(!text || text === lastSeen) return;

  lastSeen = text;

  chrome.runtime.sendMessage({
    type:"NEW_MAIL",
    payload:text
  });
}

const observer = new MutationObserver(mutations=>{
  mutations.forEach(m=>{
    m.addedNodes.forEach(node=>{
      if(node.innerText){
        setTimeout(()=>extractEmail(node),500);
      }
    });
  });
});

function start(){
  const inbox = document.querySelector("table");
  if(inbox){
    observer.observe(inbox,{childList:true, subtree:true});
    console.log("AI Listener Active");
  }
}

setTimeout(start,3000);