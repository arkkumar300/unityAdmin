import { useState, useEffect } from "react";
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
  TextField,
  Box,
} from "@mui/material";
import { SelectChangeEvent } from "@mui/material";

const CompleteDashboard = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const [completedTests, setCompletedTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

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

      const totalTestCount = Object.values(response.data.result).reduce(
        (sum: any, count: any) => sum + count,
        0
      );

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

  useEffect(() => {
    if (selectedTimeRange !== "dataRange") {
      fetchCompletedTests(selectedTimeRange);
    } else if (startTime && endTime) {
      fetchCompletedTests(`${startTime}&${endTime}`);
    }
  }, [selectedTimeRange, startTime, endTime]);

  const handleTimeRangeChange = (event: SelectChangeEvent<string>) => {
    const newValue = event.target.value;
    setSelectedTimeRange(newValue);
    if (newValue !== "dataRange") {
      setStartTime("");
      setEndTime("");
    }
  };

  return (
    <Grid item xs={12} md={4}>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Completed Tests
        </Typography>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Time Range</InputLabel>
          <Select value={selectedTimeRange} onChange={handleTimeRangeChange}>
            <MenuItem value="today">Today</MenuItem>
            <MenuItem value="yesterday">Yesterday</MenuItem>
            <MenuItem value="thisWeek">This Week</MenuItem>
            <MenuItem value="thisMonth">This Month</MenuItem>
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="dataRange">Date Range</MenuItem>
          </Select>
        </FormControl>
        {selectedTimeRange === "dataRange" && (
          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <TextField
              label="Start Time"
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="End Time"
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Box>
        )}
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
