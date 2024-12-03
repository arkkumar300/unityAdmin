import axios from "axios";

const url = import.meta.env.VITE_API_URL;
const api = `${url}lunaevent`;

const token = localStorage.getItem("token") || "";

export const getAllEvent = async () => {
  const response = await axios.get(`${api}/`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};

export const createEvent = async (data: any) => {
  const response = await axios.post(`${api}signup`, data, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};

export const updateEvent = async (id: any, data: any) => {
  console.log(" Approve User ", id);
  const response = await axios.put(`${api}approve/${id}`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  console.log(" Approve Respone ", response);
  return response.data;
};
export const deleteEvent = async (id: any) => {
  const response = await axios.delete(`${api}delete/${id}`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};
