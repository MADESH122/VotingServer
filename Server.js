const express=require("express");
const cors=require("cors");
const bodyParser=require("body-parser")
const app=express();
const port=4000;

app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

var candidates=[];

// Register form 
app.post("/register",(req,res)=>{
    const datas=req.body
    console.log(datas)
    candidates.push(datas)
    res.json({message:"candidate register successfully",allUsers:candidates})
})

// Sort based on votes
app.get("/order",(req,res)=>{
    var order=candidates.sort((a,b)=>
        b.totalvoters.length-a.totalvoters.length
    )
    res.json(order)
})

// Select And Vote the Candidate
app.post("/selectVote",(req,res)=>{
    const vdatas=req.body
    console.log(vdatas)
    if(candidates.length!==0){
        for(i=0;i<candidates.length;i++){
            if(candidates[i].fname==vdatas.SelectCandidate){
                candidates[i].totalvoters.push(vdatas)
                console.log(candidates)
            }
        }
    }
    else{
        res.json({message:"Voting Process is failed"})
    }
})

// To Get And Display The Candidate Details 
app.get("/candidatesDetails",(req,res)=>{
    res.json(candidates)
})

app.listen(port,()=>{
    console.log(`Server is running on ${port}`)
})