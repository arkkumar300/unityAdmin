import { createContext, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import {
  getAllEvent,
  createEvent,
  deleteEvent,
  updateEvent,
} from "../../api/luenApi";
import { useNotification } from "../useNotification";

export const EventContext = createContext({} as any);

export const EventProvider = ({ children }: any) => {
  const queryClient = useQueryClient();
  const { showNotification } = useNotification();
  const { data: events, isLoading, error } = useQuery("events", getAllEvent);

  const { mutate: createEventMutation } = useMutation(createEvent, {
    onSuccess: () => {
      queryClient.invalidateQueries("events");
      showNotification(" Event created successfully", "success");
    },

    onError: (error: any) => {
      showNotification(error.message, "error");
    },
  });

  const { mutate: updateEventMutation } = useMutation(
    (data: any) => updateEvent(data?.id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("events");
        showNotification("Event updated successfully", "success");
      },

      onError: (error: any) => {
        showNotification(error.message.response.data.message, "error");
      },
    }
  );

  const { mutate: deleteEventMutation } = useMutation(deleteEvent, {
    onSuccess: () => {
      queryClient.invalidateQueries("events");
      showNotification("News deleted successfully", "success");
    },

    onError: (error: any) => {
      showNotification(error.message.response.data.message, "error");
    },
  });

  const value = {
    events,
    isLoading,
    error,
    createEventMutation,
    updateEventMutation,
    deleteEventMutation,
  };

  return (
    <EventContext.Provider value={value}>{children}</EventContext.Provider>
  );
};

export const useEvent = () => useContext(EventContext);
