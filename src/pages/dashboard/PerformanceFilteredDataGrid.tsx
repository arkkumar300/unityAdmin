import React, { useState } from "react";
import {
  Grid,
  Paper,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
} from "@mui/material";

interface LabData {
  state: string;
  active: number;
  inactive: number;
  total: number;
}

interface LabsByStateProps {
  summarizedRows: LabData[];
}

const LabsByState: React.FC<LabsByStateProps> = ({ summarizedRows }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const displayedRows = summarizedRows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Grid item xs={12} md={8}>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Labs By State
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
              {displayedRows.length > 0 ? (
                displayedRows.map((lab: LabData) => (
                  <TableRow key={lab.state}>
                    <TableCell>{lab.state}</TableCell>
                    <TableCell align="right">{lab.active}</TableCell>
                    <TableCell align="right">{lab.inactive}</TableCell>
                    <TableCell align="right">{lab.total}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={summarizedRows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Grid>
  );
};

export default LabsByState;
