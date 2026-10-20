import axios from "axios";

const api = import.meta.env.VITE_API_URL;
const url = `${api}`;

const token = localStorage.getItem("token");
console.log("Token ", token);
export const getAllReportAdmin = async () => {
  const response = await axios.get(`${url}test/complete/`, {
    headers: {
      "Content-Type": "multipart/form-data",
      authtoken: `${token}`,
    },
  });
  return response.data;
};
export const getAllReportWithLab = async () => {
  const response = await axios.get(`${url}test/forgivelab/`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });

  return response.data;
};

export const getReportByWeek = async () => {
  try {
    const response = await axios.get(`${url}/week`, {
      headers: {
        "Content-Type": "application/json",
        authtoken: `${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const getSalesDetails = async (id: string) => {
  try {
    const response = await axios.get(`${url}/farmer/${id}`, {
      headers: {
        "Content-Type": "application/json",
        authtoken: `${token}`,
      },
    });

    return response?.data;
  } catch (error) {
    console.error(error);
  }
};
