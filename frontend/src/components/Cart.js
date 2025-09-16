import React, {useEffect} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { fetchCart } from '../actions/cartActions';

export default function Cart(){
  const items = useSelector(s=>s.cart.items);
  const dispatch = useDispatch();
  useEffect(()=>{ dispatch(fetchCart()); },[dispatch]);
  const total = items.reduce((s,i)=>s + i.product.price * i.qty, 0).toFixed(2);
  return (
    <div>
      <h3>Your Cart</h3>
      {items.length===0 && <p>Cart is empty.</p>}
      <ul>
        {items.map(it => (
          <li key={it.product.id}>
            {it.product.name} — qty: {it.qty} — ${ (it.product.price * it.qty).toFixed(2) }
          </li>
        ))}
      </ul>
      <h4>Total: ${total}</h4>
    </div>
  );
}
