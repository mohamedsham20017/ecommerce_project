import React, {useEffect, useState} from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addToCart } from '../actions/cartActions';

export default function ProductDetail(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(()=>{ axios.get('http://localhost:5000/api/products/'+id).then(r=>setProduct(r.data)).catch(()=>setProduct(null)); },[id]);
  if(!product) return <div>Loading...</div>;
  return (
    <div style={{ maxWidth:600 }}>
      <button onClick={()=>navigate(-1)}>Back</button>
      <h3>{product.name}</h3>
      <img src={'http://localhost:5000'+product.image} alt={product.name} style={{width:'100%', height:300, objectFit:'cover'}}/>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <button onClick={() => dispatch(addToCart(product.id, 1))}>Add to Cart</button>
      <div style={{ marginTop:20 }}>
        <Link to="/cart">Go to Cart</Link>
      </div>
    </div>
  );
}
