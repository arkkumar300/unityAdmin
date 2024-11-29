"use client";

import { url } from "inspector";
import React, { createContext, useContext, useState, useEffect } from "react";

export type Event = {
  id: string;
  title: string;
  date: string;
};

type EventContextType = {
  events: Event[];
  loading: boolean;
  addEvent: (event: Omit<Event, "id">) => void;
  updateEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
};

const EventContext = createContext<EventContextType | undefined>(undefined);

export function EventProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const api = import.meta.env.VITE_API_URL;

  const url = `${api}lunaeventcontroller`;
  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const response = await fetch(url);
        setEvents(response.data.result || []); 
      } catch (error) {
        console.error("Error fetching events:", error);
        setEvents([]); 
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const addEvent = (event: Omit<Event, "id">) => {
    const newEvent = { ...event, id: Date.now().toString() };
    setEvents([...events, newEvent]);
    // In a real application, you would also send this to your API
  };

  const updateEvent = (updatedEvent: Event) => {
    setEvents(
      events.map((event) =>
        event.id === updatedEvent.id ? updatedEvent : event
      )
    );
    // In a real application, you would also send this to your API
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter((event) => event.id !== id));
    // In a real application, you would also send this to your API
  };

  return (
    <EventContext.Provider
      value={{ events, loading, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEventContext() {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error("useEventContext must be used within an EventProvider");
  }
  return context;
}
