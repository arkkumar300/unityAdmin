import { useState } from "react";
import PageView from "../../components/PageView";
import { useEvent } from "../../hooks/useEvent";
import LoadingComponent from "../../components/LoadingComponent";
import FormDialog from "./CategoryModal";
import { AddCircleRounded } from "@mui/icons-material";
import ConfirmModal from "../../components/ConfirmModal";
import EventsView from "./EventList";
import { create } from "domain";

const LunarEvents = () => {
  const {
    events,
    isLoading,
    error,
    deleteEventMutation,
    createEventMutation,
    updateEventMutation,
  } = useEvent();
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);

  if (isLoading)
    return (
      <PageView
        title="Lunar Events"
        backPath="/app/dashboard"
        actions={[
          {
            icon: <AddCircleRounded style={{ fontSize: "1rem" }} />,
            label: "Add Events",
            handler: () => setOpen(true),
            otherProps: {
              sx: {
                ml: "auto",
                fontSize: "10px",
              },
              variant: "contained",
            },
          },
        ]}
      >
        <LoadingComponent />
      </PageView>
    );

  return (
    <PageView
      title="Lunar Events"
      backPath="/app/dashboard"
      actions={[
        {
          icon: <AddCircleRounded style={{ fontSize: "1rem" }} />,
          label: "Add Events",
          handler: () => setOpen(true),
          otherProps: {
            sx: {
              ml: "auto",
              fontSize: "10px",
            },
            variant: "contained",
          },
        },
      ]}
    >
      <FormDialog
        open={open}
        handleClose={() => {
          setOpen(false);
          setSelectedCategory(null);
        }}
        handleAdd={createEventMutation}
        selectedCategory={selectedCategory}
        handleEdit={updateEventMutation}
      />
      <ConfirmModal
        open={openConfirm}
        handleClose={() => setOpenConfirm(false)}
        handleConfirm={() => {
          deleteEventMutation(selectedCategory.id);
          setOpenConfirm(false);
        }}
        title="Delete Event"
        description="Are you sure you want to delete this Event?"
        confirmText="Delete"
        cancelText="Cancel"
      />

      <EventsView
        events={events}
        setSelectedCategory={setSelectedCategory}
        setOpen={setOpen}
        setOpenConfirm={setOpenConfirm}
      />
    </PageView>
  );
};

export default LunarEvents;
