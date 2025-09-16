import axios from 'axios';
export const fetchCart = () => async dispatch => {
  const res = await axios.get('http://localhost:5000/api/cart');
  dispatch({ type: 'SET_CART', payload: res.data });
};

export const addToCart = (productId, qty=1) => async dispatch => {
  const res = await axios.post('http://localhost:5000/api/cart/add', { productId, qty });
  dispatch({ type: 'ADD_TO_CART', payload: res.data });
};
