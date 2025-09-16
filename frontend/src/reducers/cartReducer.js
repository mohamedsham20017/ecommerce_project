const initialState = { items: [] };

export default function cartReducer(state = initialState, action){
  switch(action.type){
    case 'SET_CART':
      return { ...state, items: action.payload.items };
    case 'ADD_TO_CART':
      // payload: full cart object from backend
      return { ...state, items: action.payload.items };
    default:
      return state;
  }
}
