import { ADD_PRODUCT, DELETE_PRODUCT, UPDATE_PRODUCT, AUTH_SUCCESS, AUTH_ERROR, LOGOUT, CLEAR_AUTH_ERROR, } from "./action"



const initialUser = (() => {
  try {
    return JSON.parse(localStorage.getItem("auth_user")) || null;
  } catch {
    return null;
  }
})();


const initialState = {
  products: [
    { id: 1, title: "iPhone 15", price: 999, description: "Smartphone Apple" },
    { id: 2, title: "Galaxy S24", price: 899, description: "Smartphone Samsung" },
    { id: 3, title: "MacBook Air", price: 1199, description: "Laptop Apple" },
    { id: 4, title: "AirPods Pro", price: 249, description: "Ecouteurs sans fil" },
  ],
  user: initialUser,
  isAuthenticated: Boolean(initialUser),
  authError: null,
}

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_PRODUCT:
        return { ...state, products: [...state.products, action.payload], }
    case DELETE_PRODUCT:
        return { ...state, products: state.products.filter((p) => p.id !== action.payload), }
    case UPDATE_PRODUCT:
        return {...state, products: state.products.map((p) => p.id === action.payload.id ? action.payload : p ),}
    case AUTH_SUCCESS:
      return { ...state,user: action.payload,isAuthenticated: true,authError: null,}
    case AUTH_ERROR:
      return { ...state, authError: action.payload, }
    case CLEAR_AUTH_ERROR:
      return { ...state, authError: null, }
    case LOGOUT:
      return { ...state, user: null, isAuthenticated: false, authError: null, }
  default:
        return state
  }
}




export default reducer