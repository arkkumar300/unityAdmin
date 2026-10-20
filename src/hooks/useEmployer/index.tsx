import { createContext, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import {
  getAllEmployers,
  createEmployer,
  deleteEmployer,
  updateEmployer,
} from "../../api/employerApi";
import { useNotification } from "../useNotification";

export const EmployerContext = createContext({} as any);

export const EmployerProvider = ({ children }: any) => {
  const queryClient = useQueryClient();
  const { showNotification } = useNotification();

  const {
    data: employer,
    isLoading,
    error,
  } = useQuery("employer", getAllEmployers);

  const { mutate: createEmployerMutation } = useMutation(createEmployer, {
    onSuccess: () => {
      queryClient.invalidateQueries("employer");
      showNotification("Employer created successfully", "success");
    },

    onError: (error: any) => {
      showNotification(error.message, "error");
    },
  });

  const { mutate: updateEmployerMutation } = useMutation(
    (data: any) => updateEmployer(data.id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("employer");
        showNotification("Employer updated successfully", "success");
      },

      onError: (error: any) => {
        showNotification(error.message.response.data.message, "error");
      },
    }
  );

  const { mutate: deleteEmployerMutation } = useMutation(deleteEmployer, {
    onSuccess: () => {
      queryClient.invalidateQueries("employer");
      showNotification("Employer deleted successfully", "success");
    },

    onError: (error: any) => {
      showNotification(error.message.response.data.message, "error");
    },
  });

  const value = {
    employer,
    isLoading,
    error,
    createEmployerMutation,
    updateEmployerMutation,
    deleteEmployerMutation,
  };

  return (
    <EmployerContext.Provider value={value}>
      {children}
    </EmployerContext.Provider>
  );
};

export const useEmployer = () => useContext(EmployerContext);
