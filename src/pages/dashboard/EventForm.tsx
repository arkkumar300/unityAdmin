"use client";

import { useState, useEffect } from "react";
import { Button, TextField, Box } from "@mui/material";
import { useEventContext, Event } from "./EventContext";

type EventFormProps = {
  initialEvent?: Event | null;
  onSubmit: () => void;
};

export function EventForm({ initialEvent, onSubmit }: EventFormProps) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const { addEvent, updateEvent } = useEventContext();

  useEffect(() => {
    if (initialEvent) {
      setTitle(initialEvent.title);
      setDate(initialEvent.date);
    } else {
      setTitle("");
      setDate("");
    }
  }, [initialEvent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (initialEvent) {
      updateEvent({ id: initialEvent.id, title, date });
    } else {
      addEvent({ title, date });
    }
    setTitle("");
    setDate("");
    onSubmit();
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, mb: 2 }}>
      <TextField
        fullWidth
        label="Event Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        margin="normal"
      />
      <TextField
        fullWidth
        type="date"
        label="Event Date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
        margin="normal"
        InputLabelProps={{ shrink: true }}
      />
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        {initialEvent ? "Update Event" : "Add Event"}
      </Button>
    </Box>
  );
}
