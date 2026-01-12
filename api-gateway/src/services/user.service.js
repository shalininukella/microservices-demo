import axios from "axios";

export const getUser = (id) => {
    return axios.get(`http://localhost:3001/users/${id}`);
};