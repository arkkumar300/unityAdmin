
import React, { useState } from "react";
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";

interface DateTimeFilterProps {
  dateFilter: string;
  onDateFilterChange: (filter: string) => void;
}

const DateTimeFilter: React.FC<DateTimeFilterProps> = ({
  dateFilter,
  onDateFilterChange,
}) => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const handleFilterChange = (event: SelectChangeEvent<string>) => {
    const filter = event.target.value as string;
    onDateFilterChange(filter);
    if (filter !== "dateRange") {
      setStartTime("");
      setEndTime("");
    }
  };

  const handleStartTimeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newStartTime = event.target.value;
    setStartTime(newStartTime);
    if (endTime) {
      onDateFilterChange(`${newStartTime}&${endTime}`);
    }
  };

  const handleEndTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newEndTime = event.target.value;
    setEndTime(newEndTime);
    if (startTime) {
      onDateFilterChange(`${startTime}&${newEndTime}`);
    }
  };

  return (
    <Box sx={{ mb: 2 }}>
      <FormControl sx={{ minWidth: 200, mb: 2 }}>
        <InputLabel>Date Filter</InputLabel>
        <Select value={dateFilter} onChange={handleFilterChange}>
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="today">Today</MenuItem>
          <MenuItem value="yesterday">Yesterday</MenuItem>
          <MenuItem value="thisWeek">This Week</MenuItem>
          <MenuItem value="thisMonth">This Month</MenuItem>
          <MenuItem value="dateRange">Date Range</MenuItem>
        </Select>
      </FormControl>
      {dateFilter === "dateRange" && (
        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField
            label="Start Time"
            type="datetime-local"
            value={startTime}
            onChange={handleStartTimeChange}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
          <TextField
            label="End Time"
            type="datetime-local"
            value={endTime}
            onChange={handleEndTimeChange}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
        </Box>
      )}
    </Box>
  );
};

export default DateTimeFilter;
