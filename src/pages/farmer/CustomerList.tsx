import {
  DataGrid,
  GridColDef,
  GridToolbar,
  GridCellParams,
} from "@mui/x-data-grid";
import {
  DeleteForeverRounded,
  CheckCircleOutlineRounded,
} from "@mui/icons-material";
import {
  Box,
  IconButton,
  Container,
  Typography,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
} from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";

import moment from "moment";
import { useTheme } from "@mui/material/styles";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

// ---------- Types ----------
interface Farmer {
  id: string;
  name: string;
  phoneNumber: string;
  state: string;
  district: string;
}

interface Customer {
  id: string;
  name: string;
  phoneNumber: string;
  cultureType: string;
  state: string;
  district: string;
  area: string;
  labName: string;
  labOwner: string;
  createdAt: string;
}

interface Tank {
  id: string;
  name: string;
  area: string;
  size: string;
  cultureType: string;
  farmer: Farmer | null;
  createdAt: string;
}

interface CustomersViewProps {
  customers: {
    result: Customer[];
  };
  setSelectedCustomer: (row: any) => void;
  setOpen: (open: boolean) => void;
  setOpenConfirm: (open: boolean) => void;
  setOpenConfirm2: (open: boolean) => void;
  handleUpdate: (row: any) => void;
}

// ---------- Tank Registration Modal Component ----------
interface TankModalProps {
  farmers: Farmer[];
  onTankAdded: () => void; // refresh parent list
}

const TankRegistrationModal = ({ farmers, onTankAdded }: TankModalProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    area: "",
    size: "",
    cultureType: "",
    farmerId: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setFormData({ area: "", size: "", cultureType: "", farmerId: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>
  ) => {
    const { name, value } = e.target as HTMLInputElement;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


  const handleSelectChange = (
    e: React.ChangeEvent<HTMLInputElement> | SelectChangeEvent
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(
        `${API_URL}tank/`,
        {
          area: formData.area,
          size: formData.size,
          cultureType: formData.cultureType,
          farmerId: formData.farmerId,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      onTankAdded(); // refresh the tank list
      handleClose();
    } catch (error) {
      console.error("Error adding tank:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Button variant="contained" color="primary" onClick={handleOpen}>
        Add Tank
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Tank</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} id="tank-form">
            <TextField
              margin="dense"
              label="Area"
              name="area"
              value={formData.area}
              onChange={handleChange}
              variant="outlined"
              fullWidth
              required
            />
            <TextField
              margin="dense"
              label="Size"
              name="size"
              value={formData.size}
              onChange={handleChange}
              variant="outlined"
              fullWidth
              required
            />
            <FormControl fullWidth margin="dense" variant="outlined">
              <InputLabel>Culture Type</InputLabel>
              <Select
                label="Culture Type"
                name="cultureType"
                value={formData.cultureType}
                onChange={handleSelectChange}
                required
              >
                <MenuItem value="Fish">Fish</MenuItem>
                <MenuItem value="Shrimp">Shrimp</MenuItem>
                <MenuItem value="Poly">Poly</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth margin="dense" variant="outlined">
              <InputLabel>Farmer</InputLabel>
              <Select
                label="Farmer"
                name="farmerId"
                value={formData.farmerId}
                onChange={handleSelectChange}
                required
              >
                {farmers.map((farmer) => (
                  <MenuItem key={farmer.id} value={farmer.id}>
                    {farmer.name} ({farmer.phoneNumber})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">
            Cancel
          </Button>
          <Button
            type="submit"
            form="tank-form"
            variant="contained"
            color="primary"
            disabled={submitting}
          >
            {submitting ? "Adding..." : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

// ---------- Main Component ----------
const CustomersView = ({
  customers,
  setSelectedCustomer,
  setOpen,
  setOpenConfirm,
  setOpenConfirm2,
  handleUpdate,
}: CustomersViewProps) => {
  const theme = useTheme();
  const navigate = useNavigate();

  // ----- State -----
  const [tanks, setTanks] = useState<Tank[]>([]);
  const [farmers, setFarmers] = useState<Farmer[]>([]);

  // ----- Fetch Farmers (for tank modal) -----
  const fetchFarmers = async () => {
    try {
      const response = await axios.get(`${API_URL}farmer/`);
      setFarmers(response?.data?.result || []);
    } catch (error) {
      console.error("Error fetching farmers:", error);
    }
  };

  // ----- Fetch Tanks -----
  const fetchTanks = async () => {
    try {
      const response = await axios.get(`${API_URL}tank/`);
      setTanks(response?.data?.result || []);
    } catch (error) {
      console.error("Error fetching tanks:", error);
    }
  };

  // ----- Initial loads -----
  useEffect(() => {
    fetchFarmers();
    fetchTanks();
  }, []);

  // ----- Refresh after adding tank -----
  const handleTankAdded = () => {
    fetchTanks();
  };

  // ----- Customer rows -----
  const customerRows = customers?.result?.map((item) => ({
    id: item.id,
    name: item.name,
    phoneNumber: item.phoneNumber,
    cultureType: item.cultureType,
    state: item.state,
    district: item.district,
    area: item.area,
    labName: item.labName,
    labOwner: item.labOwner,
    createdAt: item.createdAt,
  })) || [];

  // ----- Tank rows -----
  const tankRows = tanks.map((item) => ({
    id: item.id,
    name: item.name,
    area: item.area,
    size: item.size,
    cultureType: item.cultureType,
    farmerName: item.farmer?.name || "N/A",
    farmerPhone: item.farmer?.phoneNumber || "N/A",
    state: item.farmer?.state || "N/A",
    district: item.farmer?.district || "N/A",
    createdAt: item.createdAt,
  }));

  // ----- Column definitions -----
  const customerColumns: GridColDef[] = [
    { field: "name", headerName: "Name", minWidth: 150 },
    { field: "phoneNumber", headerName: "Phone", minWidth: 130 },
    { field: "state", headerName: "State", minWidth: 120 },
    { field: "district", headerName: "District", minWidth: 120 },
    { field: "area", headerName: "Area", minWidth: 100 },
    { field: "cultureType", headerName: "Culture Type", minWidth: 120 },
    { field: "labOwner", headerName: "Lab Owner", minWidth: 130 },
    { field: "labName", headerName: "Lab Name", minWidth: 130 },
    {
      field: "createdAt",
      headerName: "Created At",
      minWidth: 130,
      renderCell: (params) => (
        <Typography variant="body2">
          {moment(params.value).format("DD MMM YYYY")}
        </Typography>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      minWidth: 120,
      renderCell: (params) => {
        const { row } = params;
        return (
          <>
            <IconButton
              onClick={() => {
                setSelectedCustomer(row);
                handleUpdate(row);
              }}
            >
              <CheckCircleOutlineRounded />
            </IconButton>
            <IconButton
              onClick={() => {
                setSelectedCustomer(row);
                setOpenConfirm(true);
              }}
            >
              <DeleteForeverRounded />
            </IconButton>
          </>
        );
      },
    },
  ];

  const tankColumns: GridColDef[] = [
    { field: "name", headerName: "Name", minWidth: 150 },
    { field: "area", headerName: "Area", minWidth: 100 },
    { field: "size", headerName: "Size", minWidth: 100 },
    { field: "cultureType", headerName: "Culture Type", minWidth: 120 },
    { field: "farmerName", headerName: "Farmer Name", minWidth: 150 },
    { field: "farmerPhone", headerName: "Farmer Phone", minWidth: 130 },
    { field: "state", headerName: "State", minWidth: 120 },
    { field: "district", headerName: "District", minWidth: 120 },
    {
      field: "createdAt",
      headerName: "Created At",
      minWidth: 130,
      renderCell: (params) => (
        <Typography variant="body2">
          {moment(params.value).format("DD MMM YYYY")}
        </Typography>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      minWidth: 120,
      renderCell: (params) => {
        const { row } = params;
        return (
          <>
            <IconButton
              onClick={() => {
                setSelectedCustomer(row);
                setOpenConfirm2(true);
              }}
            >
              <DeleteForeverRounded />
            </IconButton>
          </>
        );
      },
    },
  ];

  // ----- Navigate to detail on cell click -----
  const handleCellClick = (params: GridCellParams) => {
    const { id, field } = params;
    if (field !== "actions") {
      navigate(`${id}`);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Customers Grid */}
      <Paper
        sx={{
          background: theme.palette.background.paper,
          p: 2,
          mb: 4,
        }}
        variant="outlined"
      >
        <DataGrid
          rows={customerRows}
          columns={customerColumns}
          pageSize={5}
          rowsPerPageOptions={[5, 10, 20]}
          onCellClick={handleCellClick}
          autoHeight
          checkboxSelection
          components={{ Toolbar: GridToolbar }}
        />
      </Paper>

      {/* Tanks Section */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">Tanks</Typography>
        <TankRegistrationModal farmers={farmers} onTankAdded={handleTankAdded} />
      </Box>

      <Paper
        sx={{
          background: theme.palette.background.paper,
          p: 2,
        }}
        variant="outlined"
      >
        <DataGrid
          rows={tankRows}
          columns={tankColumns}
          pageSize={5}
          rowsPerPageOptions={[5, 10, 20]}
          autoHeight
          checkboxSelection
          components={{ Toolbar: GridToolbar }}
        />      
        </Paper>
    </Container>
  );
};

export default CustomersView;