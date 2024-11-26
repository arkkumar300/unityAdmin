import React, { useState } from "react";
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers";

// import {
//   LocalizationProvider,
//   DatePicker,
// } from "@mui/x-date-pickers/AdapterDateFns";

interface DateTimeFilterProps {
  dateFilter: string;
  dateRange: [Date | null, Date | null];
  onDateFilterChange: (
    filter: string,
    range?: [Date | null, Date | null]
  ) => void;
}

const DateTimeFilter: React.FC<DateTimeFilterProps> = ({
  dateFilter,
  dateRange,
  onDateFilterChange,
}) => {
  const [customRange, setCustomRange] = useState<[Date | null, Date | null]>([
    null,
    null,
  ]);

  const handleFilterChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const filter = event.target.value as string;
    onDateFilterChange(filter);
  };

  const handleCustomDateChange = (index: 0 | 1, date: Date | null) => {
    const newRange: [Date | null, Date | null] = [...customRange];
    newRange[index] = date;
    setCustomRange(newRange);
    onDateFilterChange("range", newRange);
  };

  return (
    <Box sx={{ mb: 2 }}>
      <FormControl sx={{ minWidth: 200, mr: 2 }}>
        <InputLabel>Date Filter</InputLabel>
        {/* <Select value={dateFilter} onChange={handleFilterChange}> */}
        <Select value={dateFilter}>
          <MenuItem value="today">Today</MenuItem>
          <MenuItem value="week">This Week</MenuItem>
          <MenuItem value="month">This Month</MenuItem>
          <MenuItem value="range">Custom Date Range</MenuItem>
        </Select>
      </FormControl>

      {dateFilter === "range" && (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Start Date"
            value={customRange[0]}
            onChange={(date) => handleCustomDateChange(0, date)}
            renderInput={(params) => <TextField {...params} sx={{ mr: 2 }} />}
          />
          <DatePicker
            label="End Date"
            value={customRange[1]}
            onChange={(date) => handleCustomDateChange(1, date)}
            renderInput={(params) => <TextField {...params} />}
          />
        </LocalizationProvider>
      )}
    </Box>
  );
};

export default DateTimeFilter;

// import React from "react";
// import {
//   Box,
//   FormControl,
//   InputLabel,
//   MenuItem,
//   Select,
//   SelectChangeEvent,
// } from "@mui/material";

// interface DateTimeFilterProps {
//   dateFilter: string;
//   onDateFilterChange: (filter: string) => void;
// }

// const DateTimeFilter: React.FC<DateTimeFilterProps> = ({
//   dateFilter,
//   onDateFilterChange,
// }) => {
//   const handleFilterChange = (event: SelectChangeEvent<string>) => {
//     const filter = event.target.value as string;
//     onDateFilterChange(filter);
//   };

//   return (
//     <Box sx={{ mb: 2 }}>
//       <FormControl sx={{ minWidth: 200 }}>
//         <InputLabel>Date Filter</InputLabel>
//         <Select value={dateFilter} onChange={handleFilterChange}>
//           <MenuItem value="today">Today</MenuItem>
//           <MenuItem value="week">This Week</MenuItem>
//           <MenuItem value="month">This Month</MenuItem>
//           <MenuItem value="range">Custom Date Range</MenuItem>
//         </Select>
//       </FormControl>
//     </Box>
//   );
// };

// export default DateTimeFilter;
