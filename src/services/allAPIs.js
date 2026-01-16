import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Function to call API endpoints
//1 Register User 
export const registerUserAPI = async (reqBody) => {
    return await commonAPI('POST', `${serverURL}/api/register`, reqBody, {})
}
//2 Login User
export const loginUserAPI = async (reqBody) => {
    return await commonAPI('POST', `${serverURL}/api/login`, reqBody, {})
}
//3 Google Login
export const googleUserAPI = async (reqBody) => {
    return await commonAPI('POST', `${serverURL}/api/google-login`, reqBody, {})
}

// Book - add
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonAPI('POST', `${serverURL}/api/addBook`, reqBody, reqHeader)
}

// get ALL BOOK API
export const getAllBooksAPI = async (searchKey, reqHeader) => {
    return await commonAPI('GET', `${serverURL}/api/get-books?search=${searchKey}`, {}, reqHeader)
}

//get Home api
export const getHomeBooksAPI = async () => {
    return await commonAPI('GET', `${serverURL}/api/get-home-books`, {}, {})
}
//viewBook
export const viewBookAPI = async (id, reqHeader) => {
    return await commonAPI('GET', `${serverURL}/api/viewBook/${id}`, {}, reqHeader)
}
//update user
export const updateUserAPI = async (reqBody, reqHeader) => {
    return await commonAPI('GET', `${serverURL}/api/update-user/`, reqBody, reqHeader)
}


// admin
//user list
export const getUserAPI = async (reqHeader) => {
    return await commonAPI('GET', `${serverURL}/api/get-users`, {}, reqHeader)
}
export const getAdminAllBooksAPI = async (reqHeader) => {
    return await commonAPI('GET', `${serverURL}/api/get-allbooks`, {}, reqHeader)
}
//update admin
export const updateAdminAPI = async (reqBody, reqHeader) => {
    return await commonAPI('PUT', `${serverURL}/api/update-admin`, reqBody, reqHeader)
}

export const getAdminAPI = async (reqHeader) => {
    return await commonAPI('GET', `${serverURL}/api/get-admin`, {}, reqHeader)
}

//Payment
export const paymentAPI = async (reqBody, reqHeader) => {
    return await commonAPI('PUT', `${serverURL}/api/makePayment`, reqBody, reqHeader)
}


