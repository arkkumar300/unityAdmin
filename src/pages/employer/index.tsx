import { useState } from "react";
import PageView from "../../components/PageView";
import { useCategory } from "../../hooks/useCategory";
import LoadingComponent from "../../components/LoadingComponent";
import FormDialog from "./CategoryModal";
import { AddCircleRounded } from "@mui/icons-material";
import ConfirmModal from "../../components/ConfirmModal";
import EmployersView from "./EmployerList";
import { useEmployer } from "../../hooks/useEmployer";

const Employers = () => {
  const {
    employer,
    isLoading,
    error,
    createEmployerMutation,
    updateEmployerMutation,
    deleteEmployerMutation,
  } = useEmployer();
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);

  if (isLoading)
    return (
      <PageView
        title="Manage Employers"
        backPath="/app/dashboard"
        actions={[
          {
            icon: <AddCircleRounded style={{ fontSize: "1rem" }} />,
            label: "Add Employers",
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
      title="Manage Employers"
      backPath="/app/dashboard"
      actions={[
        {
          icon: <AddCircleRounded style={{ fontSize: "1rem" }} />,
          label: "Add Employers",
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
        handleAdd={createEmployerMutation}
        selectedCategory={selectedCategory}
        handleEdit={updateEmployerMutation}
        setSelectedCategory={setSelectedCategory}
        // rolesList={["Admin", "Manager", "Employer"]}
        rolesList={[
          { id: 1, role: "Admin" },
          { id: 2, role: "Manager" },
          { id: 3, role: "Employer" },
        ]}
      />

      <ConfirmModal
        open={openConfirm}
        handleClose={() => setOpenConfirm(false)}
        handleConfirm={() => {
          deleteEmployerMutation(selectedCategory.id);
          setOpenConfirm(false);
        }}
        title="Delete Employers"
        description="Are you sure you want to delete this Employers?"
        confirmText="Delete"
        cancelText="Cancel"
      />

      <EmployersView
        employer={employer}
        setSelectedCategory={setSelectedCategory}
        setOpen={setOpen}
        setOpenConfirm={setOpenConfirm}
      />
    </PageView>
  );
};

export default Employers;
