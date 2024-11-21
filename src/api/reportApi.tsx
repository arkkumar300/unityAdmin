// import axios from "axios";

// const api = import.meta.env.VITE_API_URL;
// const url = `${api}`;
// const token = localStorage.getItem("token");

// export const getAllReport = async () => {
//   try {
//     const response = await axios.get(`${url}/test/report/`, {
//       headers: {
//         "Content-Type": "application/json",
//         authtoken: `${token}`,
//       },
//     });
//     return response.data;
//   } catch (err) {
//     throw err;
//   }
// };
// export const getTanks = async () => {
//   try {
//     console.log(" Get All Tanks : ", url);
//     const response = await axios.get(`${url}tank/`, {
//       headers: {
//         "Content-Type": "application/json",
//         authtoken: `${token}`,
//       },
//     });
//     console.log(" Alls  Tanks Response  - ", response.data);
//     return response.data;
//   } catch (error) {
//     throw error;
//   }
// };

// export const getForum = async (id: string) => {
//   console.log(" Get Forum  by Id-  ", id);
//   const response = await axios.get(`${url}forum/get/${id}`, {
//     headers: {
//       "Content-Type": "application/json",
//       authtoken: token,
//     },
//   });
//   console.log(" Get Forum Response ", response);
//   return response.data;
// };

// export const createForum = async (data: any) => {
//   try {
//     const response = await axios.post(`${url}forum`, data, {
//       headers: {
//         "Content-Type": "application/json",
//         authtoken: `${token}`,
//       },
//     });
//     console.log(" Create Product -  ", response?.data, data);
//     return response.data;
//   } catch (err) {
//     throw err;
//   }
// };

// export const updateForum = async (id: string, data: any) => {
//   const response = await axios.put(`${url}forum?forumId=${id}`, data, {
//     headers: {
//       "Content-Type": "application/json",
//       authtoken: `${token}`,
//     },
//   });
//   console.log(" Data  - ", { id, data }, " Response - ", response);

//   return response.data;
// };

// export const deleteForum = async (id: string) => {
//   // try {
//   console.log(`${url}?forumId=${id}`, id);
//   const response = await axios.delete(`${url}forum?forumId=${id}`, {
//     headers: {
//       "Content-Type": "application/json",
//       authtoken: `${token}`,
//     },
//   });
//   console.log("Delete Product Response ", response.data);
//   return response.data;
// };

import axios from "axios";

const api = import.meta.env.VITE_API_URL;
const url = `${api}treatment`;

const token = localStorage.getItem("token");

export const getSales = async () => {
  const response = await axios.get(`${url}/test/report/`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  console.log("================= Response Get Sales dadn ", response?.data);
  return response.data;
};

export const createSale = async (data: any) => {
  const formData = new FormData();
  const { images } = data;
  formData.append("name", data.name);
  formData.append("description", data.description);
  formData.append("problemId", data.problemId);
  images.map((image: any, index: number) => {
    const val = index + 1;
    console.log("Index ", val, image);
    formData.append(`imageUrl${val}`, image);
  });
  console.log(" Create Treatment API ", formData);
  const response = await axios.post(`${url}/`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      authtoken: `${token}`,
    },
  });
  console.log(" Response = ", response);
  return response.data;
};

export const updateSale = async (id: string, data: any) => {
  const response = await axios.put(`${url}/farmer/${id}`, data, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  return response.data;
};

export const deleteSale = async (id: string) => {
  console.log(" Delete Farmer ", id);
  const response = await axios.delete(`${url}/farmer/${id}`, {
    headers: {
      "Content-Type": "application/json",
      authtoken: `${token}`,
    },
  });
  console.log(" Response ", response?.data);
  return response.data;
};

export const getAllReport = async () => {
  const response = await axios.get(`${url}/`, {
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
