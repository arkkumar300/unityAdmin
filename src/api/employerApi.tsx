import axios from "axios";

const url = import.meta.env.VITE_API_URL;
const api = `${url}employer/`;

const token = localStorage.getItem("token") || "";

export const getAllEmployers = async () => {
  const response = await axios.get(`${api}`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};

export const createEmployer = async (data: any) => {
  const response = await axios.post(`${api}signup`, data, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};

export const updateEmployer = async (id: any, data: any) => {
  const response = await axios.put(`${api}approve/${id}`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  console.log(" Approve Respone ", response);
  return response.data;
};
export const deleteEmployer = async (id: any) => {
  const response = await axios.delete(`${api}delete/${id}`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};
