"use client";

import {
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  CircularProgress,
} from "@mui/material";
import { useEventContext, Event } from "./EventContext";

type EventListProps = {
  events: Event[];
  loading: boolean;
  onEdit: (event: Event) => void;
};

export function EventList({ events, loading, onEdit }: EventListProps) {
  const { deleteEvent } = useEventContext();

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <List>
      {events.map((event) => (
        <ListItem key={event.id}>
          <ListItemText primary={event.title} secondary={event.date} />
          <ListItemSecondaryAction>
            <Button onClick={() => onEdit(event)} size="small">
              Edit
            </Button>
            <Button
              onClick={() => deleteEvent(event.id)}
              size="small"
              color="error"
            >
              Delete
            </Button>
          </ListItemSecondaryAction>
        </ListItem>
      ))}
    </List>
  );
}
