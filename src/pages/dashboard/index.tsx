// import { useState } from "react";
// import { useProduct } from "../../hooks/useProduct";
// import { useOrder } from "../../hooks/useOrder";
// import { useCustomer } from "../../hooks/useCustomer";
// import LoadingComponent from "../../components/LoadingComponent";
// import { useCategory } from "../../hooks/useCategory";
// import { useReport } from "../../hooks/useReport";
// import {
//   Container,
//   Grid,
//   Paper,
//   Typography,
//   Card,
//   CardContent,
//   CardHeader,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Box,
//   Tab,
//   Tabs,
// } from "@mui/material";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import PageView from "../../components/PageView";
// import LabsByState from "./PerformanceFilteredDataGrid";
// import PerformanceDashboard from "./TopPerfirmanceLabs";
// import CompleteDashboard from "./NumberOfCompletedTest";
// interface LabData {
//   state: string;
//   active: number;
//   total: number;
//   inactive: number;
// }

// interface TestData {
//   type: string;
//   count: number;
//   timestamp: string;
// }

// interface PerformerData {
//   id: number;
//   labName: string;
//   testsCompleted: number;
//   state: string;
// }

// export default function Dashboard() {
//   const [selectedState, setSelectedState] = useState("all");
//   const { orders } = useOrder();
//   const { categories } = useCategory();
//   const { products } = useProduct();
//   const { customers } = useCustomer();
//   const { salesReport, report, isLoading } = useReport();
//   if (isLoading) {
//     <PageView title="Dashboard">
//       <LoadingComponent />
//     </PageView>;
//   }
//   if (!products || !orders || !customers || !salesReport || !report) {
//     <PageView title="Dashboard">
//       <LoadingComponent />
//     </PageView>;
//   }
//   const rows =
//     customers?.result?.map((item: any) => ({
//       id: item?.id,
//       name: item?.name,
//       phoneNumber: item?.phoneNumber,
//       qualification: item?.qualification,
//       state: item?.state,
//       district: item?.district,
//       area: item?.area,
//       labName: item?.labName,
//       status: item?.status,
//       createdAt: item?.updatedAt,
//       isActive: item?.isActive,
//     })) || [];

//   const [completedTests, setCompletedTests] = useState<TestData[]>([
//     {
//       type: "Water",
//       count: salesReport?.result.water,
//       timestamp: new Date().toISOString(),
//     },
//     {
//       type: "Shrimp",
//       count: salesReport?.result.shrimp,
//       timestamp: new Date().toISOString(),
//     },

//     {
//       type: "Soil",
//       count: salesReport?.result.soil,
//       timestamp: new Date().toISOString(),
//     },
//     {
//       type: "Fish",
//       count: salesReport?.result.fish,
//       timestamp: new Date().toISOString(),
//     },
//     {
//       type: "Pcr",
//       count: salesReport?.result.pcr,
//       timestamp: new Date().toISOString(),
//     },
//     {
//       type: "Feed",
//       count: salesReport?.result.feed,
//       timestamp: new Date().toISOString(),
//     },
//     {
//       type: "Culture",
//       count: salesReport?.result.culture,
//       timestamp: new Date().toISOString(),
//     },
//     {
//       type: "Total",
//       count:
//         salesReport?.result.culture +
//         salesReport?.result.feed +
//         salesReport?.result.pcr +
//         salesReport?.result.soil +
//         salesReport?.result.fish +
//         salesReport?.result.shrimp +
//         salesReport?.result.water,
//       timestamp: new Date().toISOString(),
//     },
//   ]);
//   const [topPerformers, setTopPerformers] = useState<PerformerData[]>(
//     Array.from({ length: 10 }, (_, i) => ({
//       id: i + 1,
//       labName: `Lab ${i + 1}`,
//       testsCompleted: Math.floor(Math.random() * 100),
//       state: ["Andhra Pradesh", "Karnataka", "Tamil Nadu"][
//         Math.floor(Math.random() * 3)
//       ],
//     }))
//   );

//   const completedTestsByLab = report?.result?.reduce((acc: any, test: any) => {
//     const labName = test.tank?.name;
//     const state = test.tank?.farmer?.state;

//     if (labName) {
//       if (!acc[labName]) {
//         acc[labName] = { labName, state, completedTests: 0 };
//       }

//       acc[labName].completedTests += 1;
//     }

//     return acc;
//   }, {});

//   var totalLab1 = 0;
//   var totalActive1 = 0;
//   var totalInactive1 = 0;

//   const summary = rows?.reduce((acc: any, lab: any) => {
//     const { state, isActive } = lab;

//     if (!acc[state]) {
//       acc[state] = { state, active: 0, inactive: 0, total: 0 };
//     }
//     totalLab1 += 1;
//     acc[state].total += 1;
//     if (isActive) {
//       totalActive1 += 1;
//       acc[state].active += 1;
//     } else {
//       totalInactive1 += 1;
//       acc[state].inactive += 1;
//     }

//     return acc;
//   }, {});

//   const summarizedRows = Object.values(summary || {});

//   const completedTestsByStateObject = Object.values(
//     completedTestsByLab || {}
//   ).sort((a: any, b: any) => b.completedTests - a.completedTests);

//   isLoading && <LoadingComponent />;
//   return (
//     <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
//       <Typography variant="h4" gutterBottom>
//         Admin Dashboard
//       </Typography>

//       {/* Summary Cards */}
//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Typography variant="h5" color="textSecondary" gutterBottom>
//                 Labs Information
//                 <Typography variant="h5" color="textPrimary" gutterBottom>
//                   Total Active Labs:- {totalActive1} / {totalLab1}
//                 </Typography>
//                 <Typography variant="h5" color="textPrimary" gutterBottom>
//                   Total Inactive Labs:- {totalInactive1} / {totalLab1}
//                 </Typography>
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Typography color="textSecondary" gutterBottom>
//                 Completed Tests Today
//               </Typography>
//               <Typography variant="h5">
//                 {completedTests[9]?.count || 0}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Typography color="textSecondary" gutterBottom>
//                 Total Media Items
//               </Typography>
//               <Typography variant="h5">
//                 Total News: {categories?.result?.length}
//               </Typography>
//               <Typography variant="h5">
//                 Total Videos: {orders?.result?.length}
//               </Typography>
//               <Typography variant="h5">
//                 Total Books: {products?.result?.length}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       <Grid container spacing={3}>
//         <LabsByState summarizedRows={summarizedRows as LabData[]} />

//         <CompleteDashboard />

//         <PerformanceDashboard />
//         {/* Statistics Graph */}
//         <Grid item xs={12}>
//           <Paper sx={{ p: 2 }}>
//             <Typography variant="h6" gutterBottom>
//               Statistics Graph
//             </Typography>
//             <Box sx={{ height: 400 }}>
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart
//                   data={topPerformers}
//                   margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//                 >
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="labName" />
//                   <YAxis />
//                   <Tooltip />
//                   <Line
//                     type="monotone"
//                     dataKey="testsCompleted"
//                     stroke="#8884d8"
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </Box>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Container>
//   );
// }
import { useState } from "react";
import { useProduct } from "../../hooks/useProduct";
import { useOrder } from "../../hooks/useOrder";
import { useCustomer } from "../../hooks/useCustomer";
import LoadingComponent from "../../components/LoadingComponent";
import { useCategory } from "../../hooks/useCategory";
import { useReport } from "../../hooks/useReport";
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
import { Button, Dialog, DialogTitle, DialogContent } from "@mui/material";
import { EventForm } from "./EventForm";
import { EventList } from "./EventList";
import { useEventContext, Event } from "./EventContext";

import PageView from "../../components/PageView";
import LabsByState from "./PerformanceFilteredDataGrid";
import PerformanceDashboard from "./TopPerfirmanceLabs";
import CompleteDashboard from "./NumberOfCompletedTest";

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
  const { orders } = useOrder();
  const { categories } = useCategory();
  const { products } = useProduct();
  const { customers } = useCustomer();
  const { salesReport, report, isLoading } = useReport();

  if (isLoading) {
    return (
      <PageView title="Dashboard">
        <LoadingComponent />
      </PageView>
    );
  }

  if (!products || !orders || !customers || !salesReport || !report) {
    return (
      <PageView title="Dashboard">
        <LoadingComponent />
      </PageView>
    );
  }
  const { events, loading } = useEventContext();
  const [open, setOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const handleClose = () => {
    setOpen(false);
    setEditingEvent(null);
  };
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

  // const [completedTests, setCompletedTests] = useState<TestData[]>([
  //   {
  //     type: "Water",
  //     count: salesReport?.result.water,
  //     timestamp: new Date().toISOString(),
  //   },
  //   {
  //     type: "Shrimp",
  //     count: salesReport?.result.shrimp,
  //     timestamp: new Date().toISOString(),
  //   },
  //   {
  //     type: "Soil",
  //     count: salesReport?.result.soil,
  //     timestamp: new Date().toISOString(),
  //   },
  //   {
  //     type: "Fish",
  //     count: salesReport?.result.fish,
  //     timestamp: new Date().toISOString(),
  //   },
  //   {
  //     type: "Pcr",
  //     count: salesReport?.result.pcr,
  //     timestamp: new Date().toISOString(),
  //   },
  //   {
  //     type: "Feed",
  //     count: salesReport?.result.feed,
  //     timestamp: new Date().toISOString(),
  //   },
  //   {
  //     type: "Culture",
  //     count: salesReport?.result.culture,
  //     timestamp: new Date().toISOString(),
  //   },
  //   {
  //     type: "Total",
  //     count:
  //       salesReport?.result.culture +
  //       salesReport?.result.feed +
  //       salesReport?.result.pcr +
  //       salesReport?.result.soil +
  //       salesReport?.result.fish +
  //       salesReport?.result.shrimp +
  //       salesReport?.result.water,
  //     timestamp: new Date().toISOString(),
  //   },
  // ]);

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

  // const completedTestsByLab = report?.result?.reduce((acc: any, test: any) => {
  //   const labName = test.tank?.name;
  //   const state = test.tank?.farmer?.state;

  //   if (labName) {
  //     if (!acc[labName]) {
  //       acc[labName] = { labName, state, completedTests: 0 };
  //     }

  //     acc[labName].completedTests += 1;
  //   }

  //   return acc;
  // }, {});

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

  const summarizedRows = Object.values(summary || {});

  // const completedTestsByStateObject = Object.values(
  //   completedTestsByLab || {}
  // ).sort((a: any, b: any) => b.completedTests - a.completedTests);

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
                Labs Information
                <Typography variant="h5" color="textPrimary" gutterBottom>
                  Total Active Labs:- {totalActive1} / {totalLab1}
                </Typography>
                <Typography variant="h5" color="textPrimary" gutterBottom>
                  Total Inactive Labs:- {totalInactive1} / {totalLab1}
                </Typography>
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
              <Typography variant="h5">{75}</Typography>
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
        <Grid item xs={12} sm={6} md={3}>
          <Button variant="outlined" onClick={() => setOpen(true)}>
            Manage Events
          </Button>
          <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle>Event Manager</DialogTitle>
            <DialogContent>
              <EventForm initialEvent={editingEvent} onSubmit={handleClose} />
              <EventList
                events={events}
                loading={loading}
                onEdit={(event) => {
                  setEditingEvent(event);
                  setOpen(true);
                }}
              />
            </DialogContent>
          </Dialog>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <LabsByState summarizedRows={summarizedRows as LabData[]} />

        <CompleteDashboard />

        <PerformanceDashboard />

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
