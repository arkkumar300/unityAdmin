import { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import { Formik } from "formik";
import * as Yup from "yup";
import {
  ButtonGroup,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Input,
  InputLabel,
  Select,
  FormControl,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { ThreeDots } from "react-loader-spinner";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useDropzone } from "react-dropzone";
import { Phone } from "@mui/icons-material";

const url = import.meta.env.VITE_API_URL;
const token = localStorage.getItem("token") || "";

// ReactQuill modules and formats

type FormDialogProps = {
  open: boolean;
  handleClose: () => void;
  handleAdd: (values: any) => void;
  handleEdit: (values: any) => void;
  selectedCategory?: any;
  setSelectedCategory?: any;
  rolesList: any;
};

const FormDialog = ({
  open,
  handleClose,
  handleAdd,
  handleEdit,
  selectedCategory,
  setSelectedCategory,
  rolesList,
}: FormDialogProps) => {
  const initialValues = {
    id: selectedCategory ? selectedCategory.id : "",
    name: selectedCategory ? selectedCategory.name : "",
    phone: selectedCategory ? selectedCategory.phone : "",
    password: selectedCategory ? selectedCategory.password : "",
    roles: selectedCategory ? selectedCategory.roles : [],
    rolesId: selectedCategory ? selectedCategory.rolesId : [],
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is Required"),
  });

  const handleRoleToggle = (
    roleId: number,
    setFieldValue: Function,
    currentRolesId: number[]
  ) => {
    const updatedRolesId = currentRolesId.includes(roleId)
      ? currentRolesId.filter((id) => id !== roleId)
      : [...currentRolesId, roleId];

    setFieldValue("rolesId", updatedRolesId); // Update the correct field
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="form-dialog-title"
    >
      <DialogTitle id="form-dialog-title">
        {selectedCategory ? "Edit Employer" : "Add Employer"}
      </DialogTitle>
      <DialogContent sx={{ marginTop: "2rem" }}>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values, { setSubmitting, resetForm }) => {
            if (selectedCategory) {
              handleEdit(values);
              setSelectedCategory(null);
            } else {
              handleAdd(values);
            }
            resetForm();
            setSubmitting(false);
            handleClose();
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            isSubmitting,
            setFieldValue,
          }) => (
            <form onSubmit={handleSubmit}>
              <TextField
                id="name"
                label="Name"
                type="text"
                fullWidth
                variant="standard"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.name && errors.name)}
                sx={{ marginBottom: 2 }}
              />
              <TextField
                id="phone"
                label="Phone"
                type="text"
                fullWidth
                variant="standard"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                sx={{ marginBottom: 2 }}
              />
              <TextField
                id="password"
                label="Password"
                type="password"
                fullWidth
                variant="standard"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                sx={{ marginBottom: 2 }}
              />

              <h4>Roles</h4>

              {rolesList?.map((role: any) => (
                <FormControlLabel
                  key={role.id}
                  control={
                    <Checkbox
                      checked={values.rolesId.includes(role.id)}
                      onChange={() =>
                        handleRoleToggle(role.id, setFieldValue, values.rolesId)
                      }
                    />
                  }
                  label={role.role}
                />
              ))}

              <DialogActions>
                <ButtonGroup>
                  <Button onClick={handleClose}>Cancel</Button>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <ThreeDots color="#fff" height={20} width={20} />
                    ) : selectedCategory ? (
                      "Edit"
                    ) : (
                      "Add"
                    )}
                  </Button>
                </ButtonGroup>
              </DialogActions>
            </form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default FormDialog;
