import React from 'react';
import bookingSideImg from '../../assets/images/booking-side.png';
import { FormField } from '../ui/FormField';
import { useAppointmentForm } from '../../hooks/useAppointmentForm';

export const AppointmentBooking = () => {
  const {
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
  } = useAppointmentForm();

  const departmentOptions = [
    { value: '', label: 'Select Specialty', disabled: true },
    { value: 'Cardiology', label: 'Cardiology' },
    { value: 'Pediatrics', label: 'Pediatrics' },
    { value: 'Neurology', label: 'Neurology' },
    { value: 'Orthopedics', label: 'Orthopedics' },
    { value: 'General Medicine', label: 'General Medicine' },
    { value: 'Diagnostic Lab', label: 'Diagnostic Lab' },
  ];

  return (
    <section className="py-14 lg:py-20 px-4 sm:px-6 md:px-8 bg-gray-50/70" id="booking">
      <div className="max-w-container-max mx-auto">
        <div className="bg-white rounded-3xl overflow-hidden clinic-shadow flex flex-col lg:flex-row border border-gray-200/80">
          
          {/* Left Panel: Booking Form */}
          <div className="lg:w-1/2 p-6 sm:p-10 lg:p-12 space-y-6">
            <div className="space-y-3">
              <span className="text-primary font-label-md text-xs sm:text-sm uppercase tracking-widest font-semibold">
                Ready to Start?
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl text-[#061d32] font-extrabold tracking-tight">
                Schedule Your Visit with Confidence
              </h2>
              <p className="text-body-md text-sm sm:text-base text-on-surface-variant">
                Fill out the form below and our medical coordinator will contact you within 2 business hours to confirm your appointment details.
              </p>
            </div>

            {/* Submission Status Alerts */}
            {submitStatus === 'success' && (
              <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-body-md flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-600 text-2xl">check_circle</span>
                <div>
                  <h4 className="font-bold text-emerald-900">Appointment Request Sent!</h4>
                  <p className="text-caption text-emerald-700 mt-0.5">
                    Thank you! Our medical coordinator will call or email you within 2 business hours.
                  </p>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="p-4 bg-rose-50 border border-rose-300 text-rose-800 rounded-xl text-body-md flex items-start gap-3">
                <span className="material-symbols-outlined text-rose-600 text-2xl">error</span>
                <div>
                  <h4 className="font-bold text-rose-900">Submission Failed</h4>
                  <p className="text-caption text-rose-700 mt-0.5">
                    {errorMessage || 'There was an issue sending your booking. Please try again or call us directly.'}
                  </p>
                </div>
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Hidden field for {{website_name}} template variable */}
              <input type="hidden" name="website_name" value={values.website_name} />

              {/* Row 1: Full Name & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                <FormField
                  label="Full Name"
                  name="full_name"
                  type="text"
                  required
                  value={values.full_name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.full_name && errors.full_name}
                  placeholder="John Doe"
                />

                <FormField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  required
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.phone && errors.phone}
                  placeholder="03374005515"
                />
              </div>

              {/* Row 2: Email & Department */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                <FormField
                  label="Email Address"
                  name="email"
                  type="email"
                  required
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && errors.email}
                  placeholder="john@example.com"
                />

                <FormField
                  label="Department"
                  name="service"
                  type="select"
                  required
                  options={departmentOptions}
                  value={values.service}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.service && errors.service}
                />
              </div>

              {/* Row 3: Preferred Date */}
              <div>
                <FormField
                  label="Preferred Date"
                  name="preferred_date"
                  type="date"
                  required
                  value={values.preferred_date}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.preferred_date && errors.preferred_date}
                />
              </div>

              {/* Row 4: Message (Optional) */}
              <div>
                <FormField
                  label="Message (Optional)"
                  name="message"
                  type="textarea"
                  rows={4}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.message && errors.message}
                  placeholder="Briefly describe your symptoms or reason for visit..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-lg btn-center-expand btn-center-expand-dark shadow-lg shadow-primary/20 font-bold flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                    <span>Sending Appointment...</span>
                  </>
                ) : (
                  <span>Confirm Booking</span>
                )}
              </button>
            </form>
          </div>

          {/* Right Panel: Decorative High-Tech Medical Image */}
          <div className="lg:w-1/2 relative hidden lg:block">
            <img
              src={bookingSideImg}
              alt="Medical specialist reviewing data on a tablet in consultation room"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
