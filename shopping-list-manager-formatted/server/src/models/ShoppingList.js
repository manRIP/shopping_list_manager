import mongoose from 'mongoose';
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},name:{type:String,required:true,trim:true},description:{type:String,default:''},recurring:{type:Boolean,default:false},recurrence:{type:String,enum:['weekly','biweekly','monthly',''],default:''},lastResetAt:{type:Date}},{timestamps:true});
export default mongoose.model('ShoppingList',schema);
