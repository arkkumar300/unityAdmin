import { useState } from "react";
import PageView from "../../components/PageView";
import { useEvent } from "../../hooks/useEvent";
import LoadingComponent from "../../components/LoadingComponent";
import FormDialog from "./CategoryModal";
import { AddCircleRounded } from "@mui/icons-material";
import ConfirmModal from "../../components/ConfirmModal";
import EventsView from "./EventList";

const LunarEvents = () => {
  const {
    events,
    isLoading,
    error,
    deleteCategoryMutation,
    createCategoryMutation,
    updateCategoryMutation,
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
        handleAdd={createCategoryMutation}
        selectedCategory={selectedCategory}
        handleEdit={updateCategoryMutation}
      />
      <ConfirmModal
        open={openConfirm}
        handleClose={() => setOpenConfirm(false)}
        handleConfirm={() => {
          deleteCategoryMutation(selectedCategory.id);
          setOpenConfirm(false);
        }}
        title="Delete Event"
        description="Are you sure you want to delete this Event?"
        confirmText="Delete"
        cancelText="Cancel"
      />

      <EventsView
        events={events}
        setSelectedEvent={setSelectedCategory}
        setOpen={setOpen}
        setOpenConfirm={setOpenConfirm}
      />
    </PageView>
  );
};

export default LunarEvents;
