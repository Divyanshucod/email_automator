chrome.storage.local.get("pending",(res)=>{
  document.getElementById("data").textContent =
    JSON.stringify(res.pending.parsed,null,2);
});

document.getElementById("yes").onclick = async ()=>{
  const {pending} = await chrome.storage.local.get("pending");

  await fetch("http://localhost:3000/confirm",{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body: JSON.stringify(pending)
  });

  window.close();
};

document.getElementById("no").onclick = ()=>{
  window.close();
};