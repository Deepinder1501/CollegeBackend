const express = require('express');
const router = express.Router();
// let events = require('../data/event');

const fs=require('fs');

const path=require('path');
const filePath=path.join(__dirname,"../data/registrations.json");



router.get('/', (req, res) => {
  try {
    if (!fs.existsSync(filePath)) {
      return res.json([]);
    }

    const data = fs.readFileSync(filePath, 'utf-8');
    const registrations = JSON.parse(data || "[]");
    res.json(registrations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "something went wrong" });
  }
});

router.post('/',(req,res)=>{
    let registrations=[];

    if(fs.existsSync(filePath)){
        const data=fs.readFileSync(filePath,'utf-8');
        registrations=JSON.parse(data||"[]");
    }

    const newReg={
        id:registrations.length>0?registrations[registrations.length-1].id+1:1,
        eventId:req.body.eventId,
        name:req.body.name,
        email:req.body.email
    };

    registrations.push(newReg);
    fs.writeFileSync(filePath, JSON.stringify(registrations,null,2),'utf-8');

    res.status(201).json(newReg);
});

module.exports=router;