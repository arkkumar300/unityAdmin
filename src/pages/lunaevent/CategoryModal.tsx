// import { useState } from "react";
// import TextField from "@mui/material/TextField";
// import Dialog from "@mui/material/Dialog";
// import DialogActions from "@mui/material/DialogActions";
// import DialogContent from "@mui/material/DialogContent";
// import DialogTitle from "@mui/material/DialogTitle";
// import Button from "@mui/material/Button";
// import { Formik } from "formik";
// import * as Yup from "yup";

// type FormDialogProps = {
//   open: boolean;
//   handleClose: () => void;
//   handleAdd: (values: any) => void;
//   handleEdit: (values: any) => void;
//   selectedCategory: any;
// };

// const FormDialog = ({
//   open,
//   handleClose,
//   handleAdd,
//   handleEdit,
//   selectedCategory,
// }: FormDialogProps) => {
//   const initialValues = {
//     title: selectedCategory ? selectedCategory.title : "",
//     datetime: selectedCategory ? selectedCategory.datetime : "",
//   };

//   const validationSchema = Yup.object({
//     title: Yup.string().required("Title is required"),
//     datetime: Yup.string().required("Date and time are required"),
//   });

//   return (
//     <Dialog open={open} onClose={handleClose}>
//       <DialogTitle>{selectedCategory ? "Edit Event" : "Add Event"}</DialogTitle>
//       <DialogContent>
//         <Formik
//           initialValues={initialValues}
//           validationSchema={validationSchema}
//           onSubmit={(values, { setSubmitting, resetForm }) => {
//             if (selectedCategory) {
//               handleEdit(values);
//             } else {
//               handleAdd(values);
//             }
//             resetForm();
//             setSubmitting(false);
//             handleClose();
//           }}
//         >
//           {({
//             values,
//             errors,
//             touched,
//             handleChange,
//             handleBlur,
//             handleSubmit,
//             isSubmitting,
//           }) => (
//             <form onSubmit={handleSubmit}>
//               <TextField
//                 autoFocus
//                 id="title"
//                 label="Title"
//                 type="text"
//                 fullWidth
//                 variant="standard"
//                 value={values.title}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 error={Boolean(touched.title && errors.title)}
//                 // helperText={touched.title && errors.title}
//                 sx={{ marginBottom: 2 }}
//               />
//               <TextField
//                 id="datetime"
//                 label="Date and Time"
//                 type="datetime-local"
//                 fullWidth
//                 variant="standard"
//                 value={values.datetime}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 error={Boolean(touched.datetime && errors.datetime)}
//                 // helperText={touched.datetime && errors.datetime}
//                 InputLabelProps={{
//                   shrink: true, // Ensures the label remains above the input when a value is set
//                 }}
//                 sx={{ marginBottom: 2 }}
//               />
//               <DialogActions>
//                 <Button onClick={handleClose}>Cancel</Button>
//                 <Button
//                   type="submit"
//                   variant="contained"
//                   disabled={isSubmitting}
//                 >
//                   {selectedCategory ? "Edit" : "Add"}
//                 </Button>
//               </DialogActions>
//             </form>
//           )}
//         </Formik>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default FormDialog

import { useState } from "react";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import { Formik } from "formik";
import * as Yup from "yup";
import { id } from "date-fns/locale";

type FormDialogProps = {
  open: boolean;
  handleClose: () => void;
  handleAdd: (values: any) => void;
  handleEdit: (values: any) => void;
  selectedCategory: any;
};

const FormDialog = ({
  open,
  handleClose,
  handleAdd,
  handleEdit,
  selectedCategory,
}: FormDialogProps) => {
  const initialValues = {
    id: selectedCategory?.id || "",
    name: selectedCategory?.name || "",
    date: selectedCategory?.date || "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    date: Yup.string().required("Date and time are required"),
  });

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>{selectedCategory ? "Edit Event" : "Add Event"}</DialogTitle>
      <DialogContent>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          // enableReinitialize // Enables Formik to reinitialize when `initialValues` change
          onSubmit={(values, { setSubmitting, resetForm }) => {
            if (selectedCategory) {
              handleEdit(values);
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
                label="Title"
                type="text"
                fullWidth
                variant="standard"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.name && errors.name)}
                // helperText={touched.title && errors.title}
                sx={{ marginBottom: 2 }}
              />
              <TextField
                id="date"
                label="Date and Time"
                type="datetime-local"
                fullWidth
                variant="standard"
                value={values.date}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.date && errors.date)}
                // helperText={touched.datetime && errors.datetime}
                InputLabelProps={{
                  shrink: true, // Ensures the label remains above the input when a value is set
                }}
                sx={{ marginBottom: 2 }}
              />
              <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isSubmitting}
                >
                  {selectedCategory ? "Edit" : "Add"}
                </Button>
              </DialogActions>
            </form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default FormDialog;
