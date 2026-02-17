import axios from "axios";

const BASE_URL = "http://localhost:8080";

/* CREATE Account */
export const createAccount = (accountData) => {
    return axios.post(`${BASE_URL}/save`, accountData);
};

/* READ Account By ID */
export const viewAccountById =async (id) => {
    return await axios.get(`${BASE_URL}/view/${id}`);
};

/* UPDATE Account By ID */
export const updateAccountById = (id, accountData) => {
    return axios.put(`${BASE_URL}/update/${id}`, accountData);
};

/* DELETE Account By ID */
export const deleteAccountById = async (id) => {
    return  await axios.delete(`${BASE_URL}/delete/${id}`);
};
export const viewAllAccounts = async (page, size) => {
    return await axios.get(`${BASE_URL}/getAll?page=${page}&value=${size}`);
};

