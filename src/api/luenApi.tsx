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
  console.log("these is the data+++++++++++++++++++++++++++++++++++++++");
  console.log(data);
  const response = await axios.post(`${api}/`, data, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};

export const updateEvent = async (id: any, data: any) => {
  console.log("these is the data ==============");
  console.log(data);
  console.log("these is the id =", data?.id);
  console.log("these is the id =", id);

  const response = await axios.put(`${api}/${id}`, data, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};
export const deleteEvent = async (id: any) => {
  const response = await axios.delete(`${api}/${id}`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};
