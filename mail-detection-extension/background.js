chrome.runtime.onMessage.addListener(async (msg)=>{
  if(msg.type !== "NEW_MAIL") return;
  const isAlive = await fetch("http://localhost:3000/health", {
    method:"GET",
    headers:{ "Content-Type":"application/json" }
  });
  if(!isAlive){

  }
  const res = await fetch("http://localhost:3000/process",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ text: msg.payload })
  });

  const data = await res.json();

  if(data.decision==="auto"){
    console.log("Auto updated sheet");
  }

  if(data.decision==="ask"){
    chrome.storage.local.set({pending:data});
    chrome.action.openPopup();
  }
});


async function checkBackend(){
  try{
    await fetch("http://localhost:3000/health");
    chrome.action.setBadgeText({text:""});
  }catch{
    chrome.action.setBadgeText({text:"OFF"});
    chrome.action.setBadgeBackgroundColor({color:"red"});
  }
}

setInterval(checkBackend, 600000); // every 10 min
checkBackend();