const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Brand = require("../Model/brandModel")


router.post("/create",async (req,res) => {
    try{
        const createData = new Brand({
           
            name:req.body.name,
            description:req.body.description,
            website:req.body.website,
            status:req.body.status
        });
           await createData.save();
           res.json({
            status:"200",
            data:createData,
            message:"Data created successfully",
            success:true 
           })
    }catch(err){
        res.json({
        status:"500",
        error:err,
        message:"Data is failed to created",
        success:false
       })

    }
})

router.get("/list",async(req,res) =>{
    try{
        const readData = await Brand.find(req.body.id);
           res.json({
            status:"200",
            data:readData,
            message:"Data read successfully",
            success:true 
           })
    }catch(err){
        res.json({
        status:"500",
        error:err,
        message:"Data is failed to read",
        success:false
       })
    }
})

router.put("/update/:brand_id",async(req,res) => {
    try{
        const updateData = await Brand.findByIdAndUpdate(req.params.brand_id,req.body,{new:true});
          res.json({
            status:"200",
            data:updateData,
            message:"Data updated successfully",
            success:true 
           })
    }catch(err){
        res.json({
        status:"500",
        error:err,
        message:"Data is failed to update",
        success:false
       })
    }
})

router.delete("/delete/:brand_id",async (req,res) => {
    try{
        const deleteData = await Brand.findByIdAndDelete(req.params.brand_id);
         res.json({
            status:"200",
            data:deleteData ,
            message:"Data delete successfully",
            success:true 
           })
    }catch(err){
        res.json({
        status:"500",
        error:err,
        message:"Data is failed to delete",
        success:false
       })
    }
})

module.exports = router;