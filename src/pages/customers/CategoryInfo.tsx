import * as React from "react";
import { styled } from "@mui/material/styles";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

import {
  Grid,
  Card,
  CardContent,
  Container,
  CardMedia,
  CardHeader,
  Divider,
  CardActions,
  Typography,
  Button,
  TextField,
  TableBody,
  TableCell,
  TableRow,
  TableContainer,
  TableHead,
  Table,
  InputLabel,
  FormControl,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";
import { Box } from "@mui/system";
import { useTheme } from "@mui/material/styles";
import { useMediaQuery, Avatar } from "@mui/material";
import { Chip } from "@mui/joy";
import { CssVarsProvider } from "@mui/joy/styles";
import { useEffect, useState } from "react";
import axios from "axios";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PageView from "../../components/PageView";
import moment from "moment";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { toast, ToastContainer } from "react-toastify"; // Import react-toastify components and CSS
import "react-toastify/dist/ReactToastify.css"; // Import react-toastify CSS
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale, // Register this for the "category" scale
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
const api = import.meta.env.VITE_API_URL;
const url = `${api}user/`;

//Heders for the request
var token = localStorage.getItem("token");

console.log(" User Token = ", token, localStorage.getItem("user"));

const Item = styled(Card)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  boxShadow: "none",
  borderRadius: 0,
  "&:hover": {
    boxShadow: "0 4px 20px 0 rgba(0,0,0,0.12)",
  },
}));

const ItemMedia = styled(CardMedia)(({ theme }) => ({
  height: 300,
  backgroundSize: "fit",
}));

const CategoryInfo = ({ category }: any) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const [completedTestsToday, setCompletedTestsToday] = useState<any[]>([]);
  const [completedTestsAll, setCompletedTestsAll] = useState<any[]>([]);
  const [dateRange, setDateRange] = useState("all");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [value, setValue] = React.useState<Date | null>(null);

  const [loading, setLoading] = useState(false);
  const [isCustomRange, setIsCustomRange] = useState(false);

  const api = import.meta.env.VITE_API_URL;
  const url = `${api}`;
  const token = localStorage.getItem("token");
  type Result = {
    [key: string]: any[];
  };
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
  );

  const handleDateRangeChange = (event: SelectChangeEvent<string>) => {
    setDateRange(event.target.value as string);
    setIsCustomRange((event.target.value as string) === "dateRange");
  };
  const fetchCompletedTestsToday = async (datefilter: string) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${url}test/complete/${category?.id}/today`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result: Result = response?.data.result || {};

      // Map over the entries
      const testArray = Object.entries(result).map(
        ([testName, testResults]: [string, any[]]) => ({
          testName,
          testCount: testResults.length, // Calculate the length of each test array
        })
      );

      // Calculate the total count
      const totalTestCount = testArray.reduce(
        (sum, test) => sum + test.testCount,
        0
      );

      testArray.push({
        testName: "Total",
        testCount: totalTestCount,
      });
      setCompletedTestsToday(Object.values(testArray));
    } catch (error) {
      console.error("Error fetching completed tests:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCompletedTestsAll = async (datefilter: string) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${url}test/complete/${category?.id}/${dateRange}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      // Step 1: Extract test names and their counts
      const result: Result = response?.data.result || {};

      // Map over the entries
      const testArray = Object.entries(result).map(
        ([testName, testResults]: [string, any[]]) => ({
          testName,
          testCount: testResults.length, // Calculate the length of each test array
        })
      );

      // Calculate the total count
      const totalTestCount = testArray.reduce(
        (sum, test) => sum + test.testCount,
        0
      );

      testArray.push({
        testName: "Total",
        testCount: totalTestCount,
      });

      setCompletedTestsAll(Object.values(testArray));
    } catch (error) {
      console.error("Error fetching completed tests:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleDateRangeSubmit = async () => {
    if (startDate && endDate) {
      // fetchCompletedTestsAll(`${startDate} & ${endDate}`);

      setLoading(true);
      try {
        const response = await axios.get(
          `${url}test/complete/${category?.id}/${startDate} & ${endDate}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        // Step 1: Extract test names and their counts
        const result: Result = response?.data.result || {};

        // Map over the entries
        const testArray = Object.entries(result).map(
          ([testName, testResults]: [string, any[]]) => ({
            testName,
            testCount: testResults.length, // Calculate the length of each test array
          })
        );

        // Calculate the total count
        const totalTestCount = testArray.reduce(
          (sum, test) => sum + test.testCount,
          0
        );

        testArray.push({
          testName: "Total",
          testCount: totalTestCount,
        });

        setCompletedTestsAll(Object.values(testArray));
      } catch (error) {
        console.error("Error fetching completed tests:", error);
      } finally {
        setLoading(false);
      }
    } else {
      alert("Please select both start and end dates.");
    }
  };
  // UseEffect for fetching completed tests
  useEffect(() => {
    fetchCompletedTestsToday(selectedTimeRange);
    fetchCompletedTestsAll(dateRange);
  }, [selectedTimeRange, dateRange]);
  // Prepare data for the bar chart
  const barData = {
    labels: Object.keys(completedTestsAll).map(
      (key: any) => completedTestsAll[key].testName
    ),
    datasets: [
      // {
      //   label: "Today's Tests",
      //   data: Object.values(completedTestsToday).map(
      //     (test: any) => test.testCount
      //   ),
      //   backgroundColor: "rgba(75, 192, 192, 0.6)",
      //   borderColor: "rgba(75, 192, 192, 1)",
      //   borderWidth: 1,
      // },
      {
        label: "All Tests",
        data: Object.values(completedTestsAll).map(
          (test: any) => test.testCount
        ),
        backgroundColor: "rgba(153, 102, 255, 0.6)",
        borderColor: "rgba(153, 102, 255, 1)",
        borderWidth: 1,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
    },
  };
  const handleOpenDialog = () => {
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
  };

  const handleApprove = () => {
    setOpen(false); // Close the dialog
    console.log(" Before API Call ", category?.id, token);
    axios
      .put(`${url}user/approve/${category?.id}`, null, {
        headers: {
          authtoken: `${token}`,
        },
      })
      .then((response) => {
        // Handle success
        console.log(" Item approved:", response.data);
        toast.success("User approved successfully", {
          position: "top-right",
          autoClose: 3000, // Auto-close the notification after 3 seconds
        });
        // You can add more logic here, such as updating your UI
      })
      .catch((error) => {
        // Handle error
        console.error("Error approving item:", error);
        toast.error("Error approving User", {
          position: "top-right",
          autoClose: 3000,
        });
      });
  };
  return (
    <PageView title="User Detail" backPath="/users">
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} lg={6}>
            <Card sx={{ height: "100%" }} variant="outlined">
              <CardHeader
                title="User Information"
                subheader={
                  <Typography variant="caption" color="secondary" gutterBottom>
                    {category?.name}
                  </Typography>
                }
              />
              <Divider />
              <ToastContainer />

              <CardContent>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Name
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      {category?.name}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Mobile
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      {category?.phoneNumber}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Lab Name
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      {category?.labName}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Qualification
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      {category?.qualification}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      {category.status == "2" ? "Date" : "Approved Date"}
                    </Typography>
                    <Typography
                      variant="body1"
                      style={{ color: "green" }}
                      gutterBottom
                    >
                      {category?.approvedDate
                        ? moment(category?.approvedDate).format("MMMM DD, YYYY")
                        : moment(category?.updatedAt).format("MMMM DD, YYYY")}
                    </Typography>
                  </Grid>
                  {category?.status == "1" && (
                    <Grid item xs={12} md={6} lg={6}>
                      <Typography
                        variant="body1"
                        color={
                          theme.palette.mode === "dark"
                            ? "textPrimary"
                            : "textSecondary"
                        }
                        gutterBottom
                      >
                        Approved By
                      </Typography>
                      <Typography
                        variant="body1"
                        color="textPrimary"
                        gutterBottom
                      >
                        {category?.approver?.name || "Yafet"}
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6} lg={6}>
            <Card sx={{ height: "100%" }} variant="outlined">
              <CardHeader
                title="Lab Information"
                subheader={
                  <Typography variant="caption" color="secondary" gutterBottom>
                    {category?.labName}
                  </Typography>
                }
              />
              <Divider />
              <CardContent>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      State
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      {category?.state}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      District
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      {category?.district}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Area
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      {category?.area}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6} lg={6}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Report Type
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      {category?.labReport}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
              {/* <Button
                  variant="contained"
                  color="primary"
                  onClick={handleOpenDialog}
                >
                  Approve
                </Button> */}
              <Dialog open={open} onClose={handleCloseDialog}>
                <DialogTitle>Confirm Approval</DialogTitle>
                <DialogContent>
                  <DialogContentText>
                    Are you sure you want to approve this user?
                  </DialogContentText>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleCloseDialog} color="primary">
                    Cancel
                  </Button>
                  <Button onClick={handleApprove} color="primary">
                    Confirm
                  </Button>
                </DialogActions>
              </Dialog>
            </Card>
          </Grid>
          <Grid item xs={12}>
            <Card sx={{ height: "100%" }} variant="outlined">
              <CardHeader
                title="Lab Image"
                subheader={
                  <Typography variant="caption" color="secondary" gutterBottom>
                    {/* {category?.labName} */}
                  </Typography>
                }
              />
              <Divider />
              <CardContent>
                <Grid container spacing={6}>
                  <Grid item xs={12} md={4}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Lab Logo
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      <img
                        src={category?.labLogo}
                        alt="Logo"
                        width="200"
                        height="200"
                      />
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Lab Image
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      <img
                        src={category?.labImage}
                        alt="Lab Image"
                        width="200"
                        height="200"
                      />
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography
                      variant="body1"
                      color={
                        theme.palette.mode === "dark"
                          ? "textPrimary"
                          : "textSecondary"
                      }
                      gutterBottom
                    >
                      Lab Report Image
                    </Typography>
                    <Typography
                      variant="body1"
                      color="textPrimary"
                      gutterBottom
                    >
                      <img
                        src={category?.labReportImage}
                        alt="Lab Image"
                        width="200"
                        height="200"
                      />
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
              <Divider />
              {category?.status == "1" && (
                <CardContent>
                  <Grid item xs={12}>
                    <Card sx={{ height: "100%" }} variant="outlined">
                      <CardHeader title="Test Results" />
                      <Divider />
                      <CardContent>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                          <Grid container spacing={2} alignItems="center">
                            <Grid item xs={12} md={4}>
                              <FormControl fullWidth>
                                <InputLabel id="date-range-label">
                                  Date Range
                                </InputLabel>
                                <Select
                                  labelId="date-range-label"
                                  value={dateRange}
                                  onChange={handleDateRangeChange}
                                  label="Date Range"
                                >
                                  <MenuItem value="all">All Time</MenuItem>
                                  <MenuItem value="today">Today</MenuItem>
                                  <MenuItem value="yesterday">
                                    Yesterday
                                  </MenuItem>
                                  <MenuItem value="thisWeek">
                                    This Week
                                  </MenuItem>
                                  <MenuItem value="thisMonth">
                                    This Month
                                  </MenuItem>
                                  <MenuItem value="dateRange">
                                    Custom Range
                                  </MenuItem>
                                </Select>
                              </FormControl>
                            </Grid>
                            {isCustomRange && (
                              <Grid
                                container
                                spacing={2}
                                alignItems="center"
                                sx={{ mb: 2, mt: 2, mr: 2 }}
                              >
                                <Grid item xs={6} md={4}>
                                  <DatePicker
                                    label="Start Date"
                                    value={startDate}
                                    onChange={(newValue) =>
                                      setStartDate(newValue)
                                    }
                                    renderInput={(params) => (
                                      <TextField fullWidth {...params} />
                                    )}
                                  />
                                </Grid>
                                <Grid item xs={6} md={4}>
                                  <DatePicker
                                    label="End Date"
                                    value={endDate}
                                    onChange={(newValue) =>
                                      setEndDate(newValue)
                                    }
                                    renderInput={(params) => (
                                      <TextField fullWidth {...params} />
                                    )}
                                  />
                                </Grid>
                                <Grid item xs={12}>
                                  <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={handleDateRangeSubmit}
                                  >
                                    Apply
                                  </Button>
                                </Grid>
                              </Grid>
                            )}
                          </Grid>
                        </LocalizationProvider>

                        <Grid container spacing={3} alignItems="center">
                          {/* Today's Tests Table */}
                          <Grid item xs={12} md={3}>
                            {loading ? (
                              <Typography>Loading...</Typography>
                            ) : (
                              <TableContainer>
                                <Table>
                                  <TableHead>
                                    <TableRow>
                                      <TableCell>Test Type</TableCell>
                                      <TableCell align="right">
                                        Count (Today)
                                      </TableCell>
                                    </TableRow>
                                  </TableHead>
                                  <TableBody>
                                    {completedTestsToday.map((test: any) => (
                                      <TableRow key={test.testName}>
                                        <TableCell>{test.testName}</TableCell>
                                        <TableCell align="right">
                                          {test.testCount}
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </TableContainer>
                            )}
                          </Grid>
                          {/* Bar Graph */}
                          <Grid item xs={12} md={6}>
                            {loading ? (
                              <Typography>Loading Chart...</Typography>
                            ) : (
                              <Bar data={barData} options={barOptions} />
                            )}
                          </Grid>
                          {/* All Tests Table */}
                          <Grid item xs={12} md={3}>
                            {loading ? (
                              <Typography>Loading...</Typography>
                            ) : (
                              <TableContainer>
                                <Table>
                                  <TableHead>
                                    <TableRow>
                                      <TableCell>Test Type</TableCell>
                                      <TableCell align="right">
                                        Count (All)
                                      </TableCell>
                                    </TableRow>
                                  </TableHead>
                                  <TableBody>
                                    {completedTestsAll.map((test: any) => (
                                      <TableRow key={test.testName}>
                                        <TableCell>{test.testName}</TableCell>
                                        <TableCell align="right">
                                          {`${test.testCount}${
                                            dateRange === "custom"
                                              ? `$${moment(startDate).format(
                                                  "YYYY-MM-DD"
                                                )}$${moment(endDate).format(
                                                  "YYYY-MM-DD"
                                                )}`
                                              : ""
                                          }`}
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </TableContainer>
                            )}
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                </CardContent>
              )}
              {category?.status == "2" && (
                <Grid container justifyContent="center" alignItems="center">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleOpenDialog}
                  >
                    Approve
                  </Button>
                </Grid>
              )}
              <Divider />
              <Dialog open={open} onClose={handleCloseDialog}>
                <DialogTitle>Confirm Approval</DialogTitle>
                <DialogContent>
                  <DialogContentText>
                    Are you sure you want to approve this user?
                  </DialogContentText>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleCloseDialog} color="primary">
                    Cancel
                  </Button>
                  <Button onClick={handleApprove} color="primary">
                    Confirm
                  </Button>
                </DialogActions>
              </Dialog>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </PageView>
  );
};

export default CategoryInfo;
