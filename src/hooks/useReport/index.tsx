import { createContext, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import {
  getAllReport,
  createForum,
  updateForum,
  deleteForum,
} from "../../api/reportsAp";
import { useNotification } from "../useNotification";
import { useParams } from "react-router-dom";

export const ReportContext = createContext({} as any);

export const ReportProvider = ({ children }: any) => {
  const queryClient = useQueryClient();

  const { showNotification } = useNotification();

  const { data: reports, isLoading, error } = useQuery("reports", getAllReport);

  const { mutate: createForumMutation } = useMutation(createForum, {
    onSuccess: () => {
      queryClient.invalidateQueries("forums");
      showNotification("Forum created successfully", "success");
    },

    onError: (error: any) => {
      showNotification(error.message, "error");
    },
  });
  console.log(" Create Forum  Response daneiel - ");
  console.log(" All Report  Response daneiel - ", reports);
  const { mutate: updateForumMutation } = useMutation(
    (data: any) => updateForum(data.id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("forums");
        showNotification("Forum updated successfully", "success");
      },

      onError: (error: any) => {
        showNotification(error.message.response.data.message, "error");
      },
    }
  );

  const { mutate: deleteForumMutation } = useMutation(deleteForum, {
    onSuccess: () => {
      queryClient.invalidateQueries("forums");
      showNotification("Forum deleted successfully", "success");
    },

    onError: (error: any) => {
      showNotification(error.message.response.data.message, "error");
    },
  });

  const value = {
    reports,
    isLoading,
    error,
    createForumMutation,
    updateForumMutation,
    deleteForumMutation,
  };

  return (
    <ReportContext.Provider value={value}>{children}</ReportContext.Provider>
  );
};

export const useReport = () => useContext(ReportContext);
