import React from "react";
import {
  DataGrid,
  GridRowsProp,
  GridColDef,
  GridToolbar,
} from "@mui/x-data-grid";
import {
  DeleteForeverRounded,
  EditRounded,
  VisibilityRounded,
} from "@mui/icons-material";
import {
  Box,
  IconButton,
  Container,
  Paper,
  Typography,
  CardMedia,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import { useTheme } from "@mui/system";

const EmployersView = ({
  employer,
  setSelectedCategory,
  setOpen,
  setOpenConfirm,
}: any) => {
  const theme = useTheme();
  const navigate = useNavigate();

  const rows: GridRowsProp =
    employer?.result.employers?.map((item: any) => {
      return {
        id: item.id,
        name: item.name,
        phone: item.phone,
        roles:
          item.Roles.map((role: any) => role.role).join(", ") || "No roles",
        createdAt: `${new Date(item?.createdAt)}`.slice(0, 25),
        updatedAt: `${new Date(item?.updatedAt)}`.slice(0, 25),
        rolesId: item.Roles.length
          ? item.Roles.map((role: any) => role.id)
          : [],
      };
    }) || [];

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 50,
    },
    {
      field: "name",
      headerName: "Name",
      width: 150,
    },
    {
      field: "phone",
      headerName: "Phone",
      width: 150,
    },
    {
      field: "roles",
      headerName: "Roles",
      width: 250,
    },
    {
      field: "createdAt",
      headerName: "Created At",
      width: 200,
    },
    {
      field: "updatedAt",
      headerName: "Updated At",
      width: 200,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params: any) => (
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <IconButton
            onClick={() => {
              setSelectedCategory(params.row);
              setOpen(true);
            }}
          >
            <EditRounded />
          </IconButton>
          <IconButton
            onClick={() => {
              setSelectedCategory(params.row);
              setOpenConfirm(true);
            }}
          >
            <DeleteForeverRounded />
          </IconButton>
          <IconButton component={Link} to={`${params.row.id}`}>
            <VisibilityRounded />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Container maxWidth="lg">
      <Paper
        sx={{ background: theme.palette.background.paper }}
        variant="outlined"
      >
        <DataGrid
          rows={rows}
          columns={columns}
          pagination
          rowsPerPageOptions={[5, 10, 20]}
          autoHeight
          initialState={{
            pagination: {
              pageSize: 5,
            },
          }}
          components={{
            Toolbar: GridToolbar,
          }}
          sx={{
            boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.05)",
          }}
        />
      </Paper>
    </Container>
  );
};

export default EmployersView;
