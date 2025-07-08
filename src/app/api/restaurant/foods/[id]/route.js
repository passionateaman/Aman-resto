import { connectionStr } from "@/app/lib/db";
import { foodSchema } from "@/app/lib/foodsModel";
import { restaurantSchema } from "@/app/lib/restaurantsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request,content){

    const id = content.params.id
    let success=false;
    console.log(id);

    await mongoose.connect(connectionStr,{useNewUrlParser:true})
    const result=await foodSchema.find({resto_id:id})
    if(result){
        success=true
    }


    return NextResponse.json({result,success})

}

export async function DELETE(request,content){

    const id = content.params.id;
    let success;
    console.log(id);

    await mongoose.connect(connectionStr,{useNewUrlParser:true})
    const result=await foodSchema.deleteOne({_id:id})
    if(result.deletedCount>0){
        success=true
    }


    return NextResponse.json({result,success})

}

