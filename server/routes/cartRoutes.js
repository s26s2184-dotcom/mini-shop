import express from "express";
import CartModel from "../models/cart.js";


//route handler to organize API endpoints
const router = express.Router();


router.post("/addToCart",async (req,res)=>{
  try{
    console.log(req.body)
    const{userId,productId,name,price} =req.body   
    const existing = await CartModel.findOne({userId,productId})
    if(existing){
      existing.quantity += 1
      await existing.save()
      return res.json(existing)
    }
    const cartItem = new CartModel({userId,productId,name,price,quantity:1})
    await cartItem.save();
    res.json(cartItem);

}catch(error){
      res.status(500).json({"message":"server error"})
  }
})

router.get('/getAll/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const products = await CartModel.find({ userId: userId });

    res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ msg: "error" });
  }
});

export default router;
