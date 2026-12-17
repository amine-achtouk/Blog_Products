import { ADD_PRODUCT, DELETE_PRODUCT, UPDATE_PRODUCT } from "./action"


const initialState = {
  products: [
    { id: 1, title: "iPhone 15", price: 999, description: "Smartphone Apple" },
    { id: 2, title: "Galaxy S24", price: 899, description: "Smartphone Samsung" },
    { id: 3, title: "MacBook Air", price: 1199, description: "Laptop Apple" },
    { id: 4, title: "AirPods Pro", price: 249, description: "Ecouteurs sans fil" },
  ],
}

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_PRODUCT:
        return { ...state, products: [...state.products, action.payload], }
    case DELETE_PRODUCT:
        return { ...state, products: state.products.filter((p) => p.id !== action.payload), }
    case UPDATE_PRODUCT:
        return {...state, products: state.products.map((p) => p.id === action.payload.id ? action.payload : p ),}
  default:
        return state
  }
}





export default reducer