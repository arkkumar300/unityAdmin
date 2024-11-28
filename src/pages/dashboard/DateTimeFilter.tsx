import React from "react";
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";

interface DateTimeFilterProps {
  dateFilter: string;
  onDateFilterChange: (filter: string) => void;
}

const DateTimeFilter: React.FC<DateTimeFilterProps> = ({
  dateFilter,
  onDateFilterChange,
}) => {
  const handleFilterChange = (event: SelectChangeEvent<string>) => {
    const filter = event.target.value as string;
    onDateFilterChange(filter);
  };

  return (
    <Box sx={{ mb: 2 }}>
      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Date Filter</InputLabel>
        <Select value={dateFilter} onChange={handleFilterChange}>
          <MenuItem value="today">Today</MenuItem>
          <MenuItem value="yesterday">Yesterday</MenuItem>
          <MenuItem value="thisWeek">This Week</MenuItem>
          <MenuItem value="thisMonth">This Month</MenuItem>
          <MenuItem value="range">Custom Date Range</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default DateTimeFilter;
