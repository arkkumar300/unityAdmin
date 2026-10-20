import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Grid,
  Paper,
  Box,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
} from "@mui/material";
import DateTimeFilter from "./DateTimeFilter";
import { SelectChangeEvent } from "@mui/material";

const PerformanceDashboard: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [selectedState, setSelectedState] = useState("all");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [datefilter, setDateFilter] = useState("all");
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [completedTestsByStateObject, setCompletedTestsByStateObject] =
    useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const api = import.meta.env.VITE_API_URL;
  const url = `${api}`;
  const token = localStorage.getItem("token");
  // Fetch Data from API
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${url}test/forgivelab/`, {
        headers: {
          "Content-Type": "application/json",
          authtoken: `${token}`,
        },
        params: { datefilter, state: selectedState },
      });
  
      const completedTestsByLab = response.data.result.reduce(
        (
          acc: Record<
            string,
            { labName: string; state: string; completedTests: number }
          >,
          test: any
        ) => {
          if (test.status === "3") {
            const labName = test.tank?.farmer?.user?.labName || "Unknown Lab";
            const state = test.tank?.farmer?.state || "Unknown State";

            // Create a unique key for the lab and state combination
            const key = `${labName} (${state})`;

            if (!acc[key]) {
              acc[key] = { labName, state, completedTests: 0 };
            }

            // Increment the count of completed tests
            acc[key].completedTests += 1;
          }

          return acc;
        },
        {}
      );

      setFilteredData(Object.values(completedTestsByLab));
      setCompletedTestsByStateObject(Object.values(completedTestsByLab));
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Data on Mount and When Filters Change
  useEffect(() => {
    fetchData();
  }, [datefilter, selectedState]);

  // Handles tab change
  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Handles the state filter change
  const handleStateChange = (event: SelectChangeEvent<string>) => {
    setSelectedState(event.target.value);
  };

  // Handles page change for the table
  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  // Handles rows per page change
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page when changing rows per page
  };

  // Handles date filter change
  const handleDateFilterChange = (
    filter: string,
    range?: [Date | null, Date | null]
  ) => {
    setDateFilter(filter);
  };

  // Filter data based on selected state
  const filteredByState =
    selectedState === "all"
      ? filteredData
      : filteredData.filter((item) => item.state === selectedState);

  // Slice data for the current page
  const currentPageData = filteredByState?.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Grid item xs={12}>
      <Paper sx={{ p: 2 }}>
        {/* Tabs Section */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Top Performers" />
            <Tab label="All Time Records" />
          </Tabs>
        </Box>

        {/* Filters Section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>State Filter</InputLabel>
            <Select value={selectedState} onChange={handleStateChange}>
              <MenuItem value="all">All States</MenuItem>
              {/* Dynamically generate state options */}
              {Array.from(
                new Set(
                  completedTestsByStateObject?.map((item: any) => item.state)
                )
              )
                .filter(Boolean)
                ?.map((state: any) => (
                  <MenuItem key={state} value={state}>
                    {state}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>

          <DateTimeFilter
            dateFilter={datefilter}
            onDateFilterChange={handleDateFilterChange}
          />
        </Box>

        {/* Table Section */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Rank</TableCell>
                    <TableCell>Lab Name</TableCell>
                    <TableCell>State</TableCell>
                    <TableCell align="right">Tests Completed</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {currentPageData?.map((performer: any, index: any) => (
                    <TableRow key={performer.labName}>
                      <TableCell>{index + 1 + page * rowsPerPage}</TableCell>
                      <TableCell>{performer.labName}</TableCell>
                      <TableCell>{performer.state}</TableCell>
                      <TableCell align="right">
                        {performer.completedTests}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Pagination Section */}
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filteredByState?.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        )}
      </Paper>
    </Grid>
  );
};

export default PerformanceDashboard;
