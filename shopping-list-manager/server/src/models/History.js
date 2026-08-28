import mongoose from 'mongoose';
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},list:{type:mongoose.Schema.Types.ObjectId,ref:'ShoppingList'},item:{type:mongoose.Schema.Types.ObjectId,ref:'ListItem'},action:{type:String,enum:['created','updated','deleted','purchased','unpurchased','list_deleted','recurring_reset'],required:true},message:String},{timestamps:true});
export default mongoose.model('History',schema);
