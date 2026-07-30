/**
 * Strict Client-Side Form Validation Utilities for Medixa Appointment Form
 */

export const validateFullName = (name) => {
  if (!name || !name.trim()) {
    return 'Full Name is required';
  }
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    return 'Full Name must be at least 2 characters long';
  }
  if (trimmed.length > 60) {
    return 'Full Name cannot exceed 60 characters';
  }
  // Allow letters, spaces, hyphens, and apostrophes
  const nameRegex = /^[A-Za-z\s'-]+$/;
  if (!nameRegex.test(trimmed)) {
    return 'Full Name can only contain letters, spaces, hyphens, and apostrophes';
  }
  return null;
};

export const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return 'Email address is required';
  }
  const trimmed = email.trim();
  // Precise RFC-compliant email formatting regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return 'Please enter a valid email address (e.g. john@example.com)';
  }
  return null;
};

export const validatePhone = (phone) => {
  if (!phone || !phone.trim()) {
    return 'Phone number is required';
  }
  const trimmed = phone.trim();
  // Strong Regex for phone numbers (E.164 and common international formats, 7-15 digits)
  const phoneRegex = /^\+?[0-9\s\-().]{7,20}$/;
  if (!phoneRegex.test(trimmed)) {
    return 'Please enter a valid phone number (e.g. +1 (555) 000-0000)';
  }
  // Count actual digits
  const digitCount = (trimmed.match(/\d/g) || []).length;
  if (digitCount < 7 || digitCount > 15) {
    return 'Phone number must contain between 7 and 15 numeric digits';
  }
  return null;
};

export const validateDepartment = (department) => {
  if (!department || !department.trim() || department === 'Select Specialty') {
    return 'Please select a medical department';
  }
  return null;
};

export const validateDate = (dateString) => {
  if (!dateString) {
    return 'Preferred Date is required';
  }
  const selectedDate = new Date(dateString);
  if (isNaN(selectedDate.getTime())) {
    return 'Please select a valid date';
  }

  // Set today to midnight (00:00:00) for comparison
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Parse YYYY-MM-DD input date as local time midnight
  const [year, month, day] = dateString.split('-').map(Number);
  const inputDate = new Date(year, month - 1, day);

  if (inputDate < today) {
    return 'Appointment date cannot be in the past. Please select today or a future date.';
  }
  return null;
};

export const validateMessage = (message) => {
  if (message && message.length > 500) {
    return 'Message cannot exceed 500 characters';
  }
  return null;
};

export const validateForm = (values) => {
  const errors = {};

  const nameErr = validateFullName(values.full_name);
  if (nameErr) errors.full_name = nameErr;

  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;

  const phoneErr = validatePhone(values.phone);
  if (phoneErr) errors.phone = phoneErr;

  const deptErr = validateDepartment(values.service);
  if (deptErr) errors.service = deptErr;

  const dateErr = validateDate(values.preferred_date);
  if (dateErr) errors.preferred_date = dateErr;

  const msgErr = validateMessage(values.message);
  if (msgErr) errors.message = msgErr;

  return errors;
};
