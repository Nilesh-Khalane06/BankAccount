import axios from "axios";

const BASE_URL = "http://localhost:8080";

/* CREATE Account */
export const createAccount = (accountData) => {
    return axios.post(`${BASE_URL}/save`, accountData);
};

/* READ Account By ID */
export const viewAccountById = (id) => {
    return axios.get(`${BASE_URL}/view/${id}`);
};

/* UPDATE Account By ID */
export const updateAccountById = (id, accountData) => {
    return axios.put(`${BASE_URL}/update/${id}`, accountData);
};

/* DELETE Account By ID */
export const deleteAccountById = (id) => {
    return axios.delete(`${BASE_URL}/delete/${id}`);
};
