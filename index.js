import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());


app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});


function scoreEmail(text){
  let score = 0;

  if(/ETA|EOD/i.test(text)) score += 0.2;
  if(/update|change|modify|remove|add/i.test(text)) score += 0.25;
  if(/urgent|priority|asap/i.test(text)) score += 0.15;
  if(text.length > 40) score += 0.1; 

  return Math.min(score,1);
}


async function parseWithAI(text){
  try{
    const prompt = `
Extract structured JSON.

Return only JSON.

Schema:
{
 "category":"",
 "flow":"",
 "request":"",
 "priority":""
}

Email:
${text}
`;

    const res = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model:"phi3",
        prompt,
        stream:false
      },
      { timeout: 20000 }
    );

    return JSON.parse(res.data.response);

  }catch(err){
    console.log("AI parse error:",err.message);
    return null;
  }
}


/* ---------------- DECISION ENGINE ---------------- */
function decide(score){
  if(score <= 0.4) return "ignore";
  if(score <= 0.7) return "ask";
  return "auto";
}


/* ---------------- PROCESS ROUTE ---------------- */
app.post("/process", async (req,res)=>{
  try{
    const { text } = req.body;
    if(!text) return res.status(400).json({error:"missing text"});

    const score = scoreEmail(text);
    const decision = decide(score);

    console.log("Email:", text);
    console.log("Score:", score, "Decision:", decision);

    if(decision === "ignore"){
      return res.json({ decision, score });
    }

    const parsed = await parseWithAI(text);

    return res.json({
      decision,
      score,
      parsed
    });

  }catch(err){
    console.log(err);
    res.status(500).json({error:"server error"});
  }
});


/* ---------------- CONFIRM ROUTE ---------------- */
app.post("/confirm", async (req,res)=>{
  try{
    const data = req.body;

    console.log("User confirmed:", data);

    // write this on the google sheet
 
    res.json({status:"updated"});
  }catch(err){
    res.status(500).json({error:"confirm failed"});
  }
});


/* ---------------- START SERVER ---------------- */
app.listen(3000, ()=>{
  console.log("Server running → http://localhost:3000");
});