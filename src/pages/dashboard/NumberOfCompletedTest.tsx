import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Grid,
  Paper,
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
  Typography,
} from "@mui/material";
import { SelectChangeEvent } from "@mui/material";

const CompleteDashboard: React.FC = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const [completedTests, setCompletedTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const api = import.meta.env.VITE_API_URL;
  const url = `${api}`;
  const token = localStorage.getItem("token");

  const fetchCompletedTests = async (datefilter: string) => {
    setLoading(true);
    try {
      const response = await axios.get(`${url}test/complete/`, {
        headers: {
          "Content-Type": "application/json",
        },
        params: { datefilter },
      });

      const testArray = Object.entries(response.data.result).map(
        ([testName, testCount]) => ({
          testName,
          testCount,
        })
      );

      // Step 2: Calculate the total sum of counts
      const totalTestCount = Object.values(response.data.result).reduce(
        (sum: any, count: any) => sum + count,
        0
      );

      // Step 3: Add the final "Total" entry
      testArray.push({
        testName: "Total",
        testCount: totalTestCount,
      });
      setCompletedTests(Object.values(testArray));
    } catch (error) {
      console.error("Error fetching completed tests:", error);
    } finally {
      setLoading(false);
    }
  };

  // UseEffect for fetching completed tests
  useEffect(() => {
    fetchCompletedTests(selectedTimeRange);
  }, [selectedTimeRange]);

  return (
    <Grid item xs={12} md={4}>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Completed Tests
        </Typography>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Time Range</InputLabel>
          <Select
            value={selectedTimeRange}
            onChange={(event: SelectChangeEvent<string>) => {
              const newTimeRange = event.target.value;
              setSelectedTimeRange(newTimeRange);
              fetchCompletedTests(newTimeRange);
            }}
          >
            <MenuItem value="today">Today</MenuItem>
            <MenuItem value="yesterday">Yesterday</MenuItem>
            <MenuItem value="thisWeek">This Week</MenuItem>
            <MenuItem value="thisMonth">This Month</MenuItem>
            <MenuItem value="all">All</MenuItem>
          </Select>
        </FormControl>
        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Test Type</TableCell>
                  <TableCell align="right">Count</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.values(completedTests).map((test) => (
                  <TableRow key={test.testName}>
                    <TableCell>{test.testName}</TableCell>
                    <TableCell align="right">{test.testCount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Grid>
  );
};

export default CompleteDashboard;
