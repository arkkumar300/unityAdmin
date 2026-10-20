import { createContext, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import {
  getAllReportAdmin,
  getAllReportWithLab,
  getReportByWeek,
} from "../../api/reportApi";
import { useNotification } from "../useNotification";

export const ReportsContext = createContext({} as any);

export const ReportsProvider = ({ children }: any) => {
  const queryClient = useQueryClient();
  const { showNotification } = useNotification();

  const {
    data: salesReport,
    isLoading,
    error,
  } = useQuery("salesReport", getAllReportAdmin);

  const { data: report } = useQuery("report", getAllReportWithLab);

  // const { data: reportByWeek } = useQuery("reportByWeek", getReportByWeek);

  const value = {
    salesReport,
    report,
    isLoading,
    error,
    // reportByWeek,
  };

  return (
    <ReportsContext.Provider value={value}>{children}</ReportsContext.Provider>
  );
};

export const useReport = () => useContext(ReportsContext);
