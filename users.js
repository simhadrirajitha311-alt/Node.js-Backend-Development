const express=require('express');
const router=express.Router();
router.get('/',(req,res)=>{
    res.json({users:['Pavani','Rajitha','princey']});
});
router.get('/id',(req,res)=>{
    const id=req.params.id;
    res.json({user:`user with ID ${id}`});
});
router.post('/',(req,res)=>{
    const newUser=req.body;
    res.status(201).json({created:newUser});
});
module.exports=router;