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

// Constants
const durationTypeList = ["days", "hours", "months", "years"];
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
    id: selectedCategory ? selectedCategory.name : "",
    name: selectedCategory ? selectedCategory.name : "",
    phone: selectedCategory ? selectedCategory.phone : "",
    password: selectedCategory ? selectedCategory.password : "",
    roles: selectedCategory ? selectedCategory.roles : [],
  };

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is Required"),
  });

  const [content, setContent] = useState("");
  const [topicId, setTopicId] = useState("");
  const [allTopics, setTopics] = useState([{ id: "", name: "" }]);
  const [file, setFile] = useState<File | null>(null);

  const handleParent = (
    event: React.ChangeEvent<{ value?: string | unknown }>
  ) => {
    setTopicId(event.target.value as string);
  };

  useEffect(() => {
    async function fetchTopic() {
      const response = await fetch(`${url}topic/`, {
        headers: {
          "Content-Type": "application/json",
          authtoken: token,
        },
      });
      const data = await response.json();
      setTopics(data?.result);
    }
    fetchTopic();
  }, []);

  const handleRoleToggle = (role: string) => {
    const updatedRoles = initialValues.roles.includes(role)
      ? initialValues.roles.filter((r: any) => r !== role)
      : [...initialValues.roles, role];
    setSelectedCategory({ ...selectedCategory, roles: updatedRoles });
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
          }) => (
            <form onSubmit={handleSubmit}>
              <TextField
                autoFocus
                id="name"
                label="Name"
                type="text"
                fullWidth
                variant="standard"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.name && errors.name)}
                // helperText={touched.name && errors.name}
                sx={{ marginBottom: 2 }}
              />
              <TextField
                autoFocus
                id="phone"
                label="Phone"
                type="text"
                fullWidth
                variant="standard"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.phone && errors.phone)}
                // helperText={touched.name && errors.name}
                sx={{ marginBottom: 2 }}
              />
              <TextField
                autoFocus
                id="password"
                label="Password"
                type="text"
                fullWidth
                variant="standard"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.password && errors.password)}
                // helperText={touched.name && errors.name}
                sx={{ marginBottom: 2 }}
              />

              <h4>Roles</h4>
              {rolesList.map((role: any) => (
                <FormControlLabel
                  key={role}
                  control={
                    <Checkbox
                      checked={values.roles.includes(role)}
                      onChange={() => handleRoleToggle(role)}
                    />
                  }
                  label={role}
                />
              ))}
              <div>
                {file && (
                  <img
                    key={file?.name}
                    src={URL.createObjectURL(file)}
                    alt={file?.name}
                    width="200"
                  />
                )}
              </div>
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
