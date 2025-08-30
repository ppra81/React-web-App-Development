import React from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const BookingForm = () => {
  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    date: Yup.date().required('Date is required'),
    time: Yup.string().required('Time is required'),
    guests: Yup.number().required('Number of guests is required').positive().integer(),
  });

  const handleSubmit = (values) => {
    console.log('Booking details:', values);
  };

  return (
    <Formik
      initialValues={{ name: '', date: '', time: '', guests: 1 }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form>
        <div>
          <label>Name</label>
          <Field name="name" type="text" />
          <ErrorMessage name="name" component="div" />
        </div>
        <div>
          <label>Date</label>
          <Field name="date" type="date" />
          <ErrorMessage name="date" component="div" />
        </div>
        <div>
          <label>Time</label>
          <Field name="time" type="time" />
          <ErrorMessage name="time" component="div" />
        </div>
        <div>
          <label>Guests</label>
          <Field name="guests" type="number" min="1" />
          <ErrorMessage name="guests" component="div" />
        </div>
        <button type="submit">Book Now</button>
      </Form>
    </Formik>
  );
};

export default BookingForm;
