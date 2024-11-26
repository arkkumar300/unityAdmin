// import { useEffect, useState } from "react";
// import TotalItem from "./TotalItemCard";
// import TotalOrder from "./TotalOrderCard";
// import TotalIncome from "./TotalIncome";
// import TotalCustomer from "./TotalCustomer";
// import RecentOrder from "./ResentOrder";
// import { Container, Grid, Typography } from "@mui/material";
// import Page from "../../components/Page";
// import IncomeAreaChart from "./IncomeAreaChart";
// import { useProduct } from "../../hooks/useProduct";
// import { useOrder } from "../../hooks/useOrder";
// import { useCustomer } from "../../hooks/useCustomer";
// import { useSales } from "../../hooks/useSales";
// import PageView from "../../components/PageView";
// import LoadingComponent from "../../components/LoadingComponent";
// import { useCategory } from "../../hooks/useCategory";

// const Dashboard = () => {
//   const gridSpacing: number = 3;
//   const { products } = useProduct();
//   const { orders } = useOrder();
//   const { customers } = useCustomer();
//   const { categories } = useCategory();
//   const { report, reportByWeek, isLoading } = useSales();

//   var totalSalesMoneyFormat = new Intl.NumberFormat("en-US", {
//     // style: "currency",
//     // currency: "INR",
//   }).format(products?.result || 0);

//   if (isLoading) {
//     console.log(" Orders oading L- ",orders);

//     <PageView title="Dashboard">
//       <LoadingComponent />
//     </PageView>
//   }

// if (!products || !orders || !customers || !report || !reportByWeek) {
//   <PageView title="Dashboard">
//     <LoadingComponent />
//   </PageView>
// }

//   console.log(" Customers - ",customers);

//   return (
//     <Page title="Dashboard">
//       <Container maxWidth="xl">
//         <Typography variant="h4" sx={{ mb: 3 }}>
//           Dashboard
//         </Typography>
//         <Grid container spacing={gridSpacing}>
//           <Grid item xs={12}>
//             <Grid container spacing={gridSpacing}>
//               <Grid item lg={4} md={6} sm={6} xs={12}>
//                 <TotalItem totalItem={categories?.result?.length || 0} />
//               </Grid>
//               <Grid item lg={4} md={6} sm={6} xs={12}>
//                 <TotalOrder totalOrder={orders?.result?.length || 0} />
//               </Grid>
//               <Grid item lg={4} md={12} sm={12} xs={12}>
//                 <Grid container spacing={1.5}>
//                   <Grid item sm={6} xs={12} md={6} lg={12}>
//                     <TotalIncome totalSales={products?.result?.length || 0} />
//                   </Grid>
//                   <Grid item sm={6} xs={12} md={6} lg={12}>
//                     <TotalCustomer totalCustomer={customers?.result?.length || 0} />
//                   </Grid>
//                 </Grid>
//               </Grid>
//             </Grid>
//           </Grid>
//           <Grid item xs={12}>
//             <Grid container spacing={gridSpacing}>
//               <Grid item xs={12} md={8}>
//                 <IncomeAreaChart reportByWeek={reportByWeek?.weeklySalesReport || []} />
//               </Grid>
//               <Grid item xs={12} md={4}>
//                 <Grid container spacing={gridSpacing}>
//                   <Grid item xs={12}>
//                     <RecentOrder orders={orders || []} />
//                   </Grid>
//                 </Grid>
//               </Grid>
//             </Grid>
//           </Grid>
//         </Grid>
//       </Container>
//     </Page>
//   );
// };

// export default Dashboard;
// "use client";
import { useEffect, useState } from "react";
// import TotalItem from "./TotalItemCard";
// import TotalOrder from "./TotalOrderCard";
// import TotalIncome from "./TotalIncome";
// import TotalCustomer from "./TotalCustomer";
// import RecentOrder from "./ResentOrder";
// import { Container, Grid, Typography } from "@mui/material";
// import Page from "../../components/Page";
// import IncomeAreaChart from "./IncomeAreaChart";
import { useProduct } from "../../hooks/useProduct";
import { useOrder } from "../../hooks/useOrder";
import { useCustomer } from "../../hooks/useCustomer";
import { useSales } from "../../hooks/useSales";
// import PageView from "../../components/PageView";
import LoadingComponent from "../../components/LoadingComponent";
import { useCategory } from "../../hooks/useCategory";
import { useReport } from "../../hooks/useReport";
import DateTimeFilter from "./DateTimeFilter";

import {
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Tab,
  Tabs,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { is } from "date-fns/locale";
import PageView from "../../components/PageView";

interface LabData {
  state: string;
  active: number;
  total: number;
  inactive: number;
}

interface TestData {
  type: string;
  count: number;
  timestamp: string;
}

interface PerformerData {
  id: number;
  labName: string;
  testsCompleted: number;
  state: string;
}

export default function Dashboard() {
  const [selectedState, setSelectedState] = useState("all");
  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const [tabValue, setTabValue] = useState(0);
  const { orders } = useOrder();
  const { categories } = useCategory();
  const { products } = useProduct();
  const { customers, isLoading } = useCustomer();
  const { salesReport, report } = useReport();
  const { sales } = useSales();
  if (isLoading) {
    <PageView title="Dashboard">
      <LoadingComponent />
    </PageView>;
  }
  if (!products || !orders || !customers || !salesReport || !report) {
    <PageView title="Dashboard">
      <LoadingComponent />
    </PageView>;
  }
  const rows =
    customers?.result?.map((item: any) => ({
      id: item?.id,
      name: item?.name,
      phoneNumber: item?.phoneNumber,
      qualification: item?.qualification,
      state: item?.state,
      district: item?.district,
      area: item?.area,
      labName: item?.labName,
      status: item?.status,
      createdAt: item?.updatedAt,
      isActive: item?.isActive,
    })) || [];

  const completedTestsByLab = report.result.reduce((acc: any, test: any) => {
    const labName = test.tank?.name;
    const state = test.tank?.farmer?.state;

    if (labName) {
      if (!acc[labName]) {
        acc[labName] = { labName, state, completedTests: 0 };
      }

      acc[labName].completedTests += 1;
    }

    return acc;
  }, {});
  const [dateFilter, setDateFilter] = useState("today"); // New State for Date Filter
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([
    null,
    null,
  ]);
  const handleDateFilterChange = (
    filter: string,
    range?: [Date | null, Date | null]
  ) => {
    setDateFilter(filter);
    if (filter === "range" && range) {
      setDateRange(range);
    }
  };
  var totalLab1 = 0;
  var totalActive1 = 0;
  var totalInactive1 = 0;

  const summary = rows?.reduce((acc: any, lab: any) => {
    const { state, isActive } = lab;

    if (!acc[state]) {
      acc[state] = { state, active: 0, inactive: 0, total: 0 };
    }
    totalLab1 += 1;
    acc[state].total += 1;
    if (isActive) {
      totalActive1 += 1;
      acc[state].active += 1;
    } else {
      totalInactive1 += 1;
      acc[state].inactive += 1;
    }

    return acc;
  }, {});
  const summarizedRows = Object.values(summary);
  const labState = [
    { state: "Andhra Pradesh" },
    { state: "Arunachal Pradesh" },
    { state: "Assam" },
    { state: "Bihar" },
    { state: "Chhattisgarh" },
    { state: "Goa" },
    { state: "Gujarat" },
    { state: "Haryana" },
    { state: "Himachal Prade" },
    { state: "Jharkhand" },
    { state: "Karnataka" },
    { state: "Kerala" },
    { state: "Madhya Pradesh" },
    { state: "Maharashtra" },
    { state: "Manipur" },
    { state: "Mizoram" },
    { state: "Meghalaya" },
    { state: "Nagaland" },
    { state: "Odisha" },
    { state: "Punjab" },
    { state: "Sikkim" },
    { state: "Rajasthan" },
    { state: "Tamil Nadu" },
    { state: "Telangana" },
    { state: "Tripura" },
    { state: "Uttarakhand" },
    { state: "West Bengal" },
    { state: "Una" },
    { state: "Bagalkat" },
    { state: "North Delhi" },
    { state: "East Delhi" },
    { state: "West Delhi" },
    { state: "South Delhi" },
    { state: "South West Delhi" },
    { state: "New Delhi" },
  ];

  const [completedTests, setCompletedTests] = useState<TestData[]>([
    {
      type: "Water",
      count: salesReport.result.water,
      timestamp: new Date().toISOString(),
    },
    {
      type: "Shrimp",
      count: salesReport.result.shrimp,
      timestamp: new Date().toISOString(),
    },

    {
      type: "Soil",
      count: salesReport.result.soil,
      timestamp: new Date().toISOString(),
    },
    {
      type: "Fish",
      count: salesReport.result.fish,
      timestamp: new Date().toISOString(),
    },
    {
      type: "Pcr",
      count: salesReport.result.pcr,
      timestamp: new Date().toISOString(),
    },
    {
      type: "Feed",
      count: salesReport.result.feed,
      timestamp: new Date().toISOString(),
    },
    {
      type: "Culture",
      count: salesReport.result.culture,
      timestamp: new Date().toISOString(),
    },
    {
      type: "Total",
      count:
        salesReport.result.culture +
        salesReport.result.feed +
        salesReport.result.pcr +
        salesReport.result.soil +
        salesReport.result.fish +
        salesReport.result.shrimp +
        salesReport.result.water,
      timestamp: new Date().toISOString(),
    },
  ]);

  const [topPerformers, setTopPerformers] = useState<PerformerData[]>(
    Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      labName: `Lab ${i + 1}`,
      testsCompleted: Math.floor(Math.random() * 100),
      state: ["Andhra Pradesh", "Karnataka", "Tamil Nadu"][
        Math.floor(Math.random() * 3)
      ],
    }))
  );

  const totalCompletedTests = completedTests.reduce(
    (sum, test) => sum + test.count,
    0
  );

  // Filter handlers
  const handleStateChange = (event: any) => {
    setSelectedState(event.target.value);
  };

  const handleTimeRangeChange = (event: any) => {
    setSelectedTimeRange(event.target.value);
  };

  const handleTabChange = (event: any, newValue: number) => {
    setTabValue(newValue);
  };
  const completedTestsByStateObject = Object.values(completedTestsByLab).sort(
    (a: any, b: any) => b.completedTests - a.completedTests
  );
  const filterByState = (state: string) => {
    return completedTestsByStateObject.filter(
      (item: any) => item.state === state
    );
  };
  // Filter top performers based on selected state
  const filteredPerformers =
    selectedState === "all"
      ? topPerformers
      : topPerformers.filter((performer) => performer.state === selectedState);
  isLoading && <LoadingComponent />;
  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h5" color="textSecondary" gutterBottom>
                Total Active Labs:- {totalActive1} / {totalLab1}
                {/* {completedTestsByState.state} */}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Completed Tests Today
              </Typography>
              <Typography variant="h5">{totalCompletedTests}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Media Items
              </Typography>
              <Typography variant="h5">
                Total News: {categories?.result?.length}
              </Typography>
              <Typography variant="h5">
                Total Videos: {orders?.result?.length}
              </Typography>
              <Typography variant="h5">
                Total Books: {products?.result?.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Labs by State */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Labs by State
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>State</TableCell>
                    <TableCell align="right">Active</TableCell>
                    <TableCell align="right">Inactive</TableCell>
                    <TableCell align="right">Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {summarizedRows.map((lab: any) => (
                    <TableRow key={lab.state}>
                      <TableCell>{lab.state}</TableCell>
                      <TableCell align="right">{lab.active}</TableCell>
                      <TableCell align="right">{lab.inactive}</TableCell>
                      <TableCell align="right">{lab.total}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Completed Tests */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Completed Tests
            </Typography>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Time Range</InputLabel>
              <Select
                value={selectedTimeRange}
                onChange={handleTimeRangeChange}
              >
                <MenuItem value="today">Today</MenuItem>
                <MenuItem value="week">This Week</MenuItem>
                <MenuItem value="month">This Month</MenuItem>
              </Select>
            </FormControl>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Test Type</TableCell>
                    <TableCell align="right">Count</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {completedTests.map((test) => (
                    <TableRow key={test.type}>
                      <TableCell>{test.type}</TableCell>
                      <TableCell align="right">{test.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Top Performers */}

        {/* <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
              <Tabs value={tabValue} onChange={handleTabChange}>
                <Tab label="Top Performers" />
                <Tab label="All Time Records" />
              </Tabs>
            </Box>
            <FormControl sx={{ mb: 2, minWidth: 120 }}>
              <InputLabel>State Filter</InputLabel>
              <Select value={selectedState} onChange={handleStateChange}>
                <MenuItem value="all">All States</MenuItem>
                {labState.map((lab: any) => (
                  <MenuItem key={lab.state} value={lab.state}>
                    {lab.state}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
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
                  {completedTestsByStateObject.map(
                    (performer: any, index: any) => (
                      <TableRow key={performer.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{performer.labName}</TableCell>
                        <TableCell>{performer.state}</TableCell>
                        <TableCell align="right">
                          {performer.completedTests}
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid> */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
              <Tabs value={tabValue} onChange={handleTabChange}>
                <Tab label="Top Performers" />
                <Tab label="All Time Records" />
              </Tabs>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 2,
              }}
            >
              <FormControl sx={{ minWidth: 120 }}>
                <InputLabel>State Filter</InputLabel>
                <Select value={selectedState} onChange={handleStateChange}>
                  <MenuItem value="all">All States</MenuItem>
                  {labState.map((lab: any) => (
                    <MenuItem key={lab.state} value={lab.state}>
                      {lab.state}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <DateTimeFilter
                dateFilter={dateFilter}
                dateRange={dateRange}
                onDateFilterChange={handleDateFilterChange}
              />
            </Box>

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
                  {completedTestsByStateObject.map(
                    (performer: any, index: any) => (
                      <TableRow key={performer.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{performer.labName}</TableCell>
                        <TableCell>{performer.state}</TableCell>
                        <TableCell align="right">
                          {performer.completedTests}
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
        {/* Statistics Graph */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Statistics Graph
            </Typography>
            <Box sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={topPerformers}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="labName" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="testsCompleted"
                    stroke="#8884d8"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
