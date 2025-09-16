import React, {useEffect, useState} from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function ProductList(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ axios.get('http://localhost:5000/api/products').then(r=>setProducts(r.data)); },[]);
  return (
    <div>
      <h3>Products</h3>
      <div style={{ display:'flex', gap:20 }}>
        {products.map(p => (
          <div key={p.id} style={{ border:'1px solid #ddd', padding:10, width:220 }}>
            <img src={'http://localhost:5000'+p.image} alt={p.name} style={{width:'100%', height:120, objectFit:'cover'}}/>
            <h4>{p.name}</h4>
            <p>Price: ${p.price}</p>
            <Link to={'/product/'+p.id}>View</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
