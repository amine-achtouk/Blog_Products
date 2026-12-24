import { getStoredUsers, saveStoredUsers } from "../data/authUsers";


export const SET_PRODUCTS = "SET_PRODUCTS"
export const ADD_PRODUCT = "ADD_PRODUCT"
export const DELETE_PRODUCT = "DELETE_PRODUCT"
export const UPDATE_PRODUCT = "UPDATE_PRODUCT"


export const AUTH_SUCCESS = "AUTH_SUCCESS";
export const AUTH_ERROR = "AUTH_ERROR";
export const CLEAR_AUTH_ERROR = "CLEAR_AUTH_ERROR";
export const LOGOUT = "LOGOUT";




export const setProducts = (products) => ({
  type: SET_PRODUCTS,
  payload: products,
})

export const addProduct = (product) => ({
  type: ADD_PRODUCT,
  payload: product,
})


export const deleteProduct = (id) => ({
  type: DELETE_PRODUCT,
  payload: id,
})


export const updateProduct = (product) => ({
  type: UPDATE_PRODUCT,
  payload: product,
})



export const authSuccess = (user) => ({
  type: AUTH_SUCCESS,
  payload: user,
});

export const authError = (message) => ({
  type: AUTH_ERROR,
  payload: message,
});

export const clearAuthError = () => ({
  type: CLEAR_AUTH_ERROR,
});

export const logoutUser = () => {
  localStorage.removeItem("auth_user");
  return { type: LOGOUT };
};


export const loginStatic = (email, password) => (dispatch) => {
  const users = getStoredUsers();
  const match = users.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password
  );

  if (!match) {
    dispatch(authError("Invalid email or password."));
    return false;
  }

  const safeUser = { ...match };
  delete safeUser.password;
  localStorage.setItem("auth_user", JSON.stringify(safeUser));
  dispatch(authSuccess(safeUser));
  return true;
};





export const registerStatic = ({ name, email, password }) => (dispatch) => {
  const users = getStoredUsers();
  const exists = users.some(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase()
  );

  if (exists) {
    dispatch(authError("Email is already registered."));
    return false;
  }

  const newUser = {
    id: String(Date.now()),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
    role: "user",
  };

  saveStoredUsers([...users, newUser]);

  const safeUser = { ...newUser };
  delete safeUser.password;
  localStorage.setItem("auth_user", JSON.stringify(safeUser));
  dispatch(authSuccess(safeUser));
  return true;
};



export const logoutStatic = () => (dispatch) => {
  dispatch(logoutUser());
};