import { useEffect } from "react";
import { useSelector } from "react-redux";
import { getAllCart } from "../../features/cartSlice";

export default function Cart() {
  const {userId} = useSelector(state => state.auth)
  useEffect(()=>{
    getAllCart(userId);
  },[])
  const {items} = useSelector(state => state.cart)
  const totalCost =0
  return (
    <div className="container-fluid bg-white p-5">
        <h2 className="text-center mb-4">Card Items......</h2>
       {
        items.map((item,idx)=>{
          return(<div>
            <span>{item.name} - {item.quantity} x {item.price}={item.quantity*item.price}</span>
            <button 
            className='btn btn-primary m-4'
          
            >+</button>
            <button className='btn btn-primary m-4'
        
            >-</button>
          </div>)
        })
        
       }
       <p>Total cost: {totalCost}</p>
    </div>
  );
}