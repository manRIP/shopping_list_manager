import mongoose from 'mongoose';
const schema=new mongoose.Schema({list:{type:mongoose.Schema.Types.ObjectId,ref:'ShoppingList',required:true},name:{type:String,required:true,trim:true},quantity:{type:Number,default:1,min:0.01},unit:{type:String,default:'pcs'},purchased:{type:Boolean,default:false},purchasedAt:{type:Date}},{timestamps:true});
export default mongoose.model('ListItem',schema);
