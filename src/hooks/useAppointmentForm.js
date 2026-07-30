import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { validateForm, validateFullName, validateEmail, validatePhone, validateDepartment, validateDate, validateMessage } from '../utils/validators';

const initialValues = {
  website_name: 'Medixa Premium Clinic',
  full_name: '',
  email: '',
  phone: '',
  service: '',
  preferred_date: '',
  message: '',
};

export const useAppointmentForm = () => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('');

  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let finalValue = value;
    if (name === 'phone') {
      finalValue = value.replace(/\D/g, '').slice(0, 11);
    }
    setValues((prev) => ({ ...prev, [name]: finalValue }));

    // Real-time re-validation for touched field
    if (touched[name]) {
      let singleError = null;
      if (name === 'full_name') singleError = validateFullName(value);
      if (name === 'email') singleError = validateEmail(value);
      if (name === 'phone') singleError = validatePhone(value);
      if (name === 'service') singleError = validateDepartment(value);
      if (name === 'preferred_date') singleError = validateDate(value);
      if (name === 'message') singleError = validateMessage(value);

      setErrors((prev) => ({ ...prev, [name]: singleError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    let singleError = null;
    if (name === 'full_name') singleError = validateFullName(value);
    if (name === 'email') singleError = validateEmail(value);
    if (name === 'phone') singleError = validatePhone(value);
    if (name === 'service') singleError = validateDepartment(value);
    if (name === 'preferred_date') singleError = validateDate(value);
    if (name === 'message') singleError = validateMessage(value);

    setErrors((prev) => ({ ...prev, [name]: singleError }));
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    setErrorMessage('');

    // Mark all fields as touched
    const allTouched = {
      full_name: true,
      email: true,
      phone: true,
      service: true,
      preferred_date: true,
      message: true,
    };
    setTouched(allTouched);

    // Validate entire form strictly
    const formErrors = validateForm(values);
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      // Focus first field with error
      const firstErrorKey = Object.keys(formErrors)[0];
      const errorElement = document.querySelector(`[name="${firstErrorKey}"]`);
      if (errorElement) {
        errorElement.focus();
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_nwx6zip';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_l768d5f';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'PllvjNCVWWytwBvlw';

      const result = await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );

      if (result.status === 200 || result.text === 'OK') {
        setSubmitStatus('success');
        resetForm();
      } else {
        throw new Error(result.text || 'Failed to send appointment request');
      }
    } catch (err) {
      console.error('EmailJS Submission Error:', err);
      setSubmitStatus('error');
      setErrorMessage(err?.text || err?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    touched,
    isSubmitting,
    submitStatus,
    errorMessage,
    formRef,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
};
