const express = require("express");
const mongoose = require("mongoose");

const brandSchema = new mongoose.Schema({
    name:{ type:String, trim:true,required:true},
    description:{ type:String,required:true},
    website:{ type:String,required:true },
    status: { type:String,enum:["active","inactive"],default:"active"},

},{timestamps:true})

module.exports = mongoose.model("Brand",brandSchema);
