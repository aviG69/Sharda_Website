import { useState } from "react";

// SF Symbol for loading spinner
function ArrowClockwise({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 4C8.37258 4 4 8.37258 4 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M16 4L22 10M16 4L10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// SF Symbol for success
function CheckmarkSeal({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M10 16L14 20L22 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// SF Symbol for error
function ExclamationCircle({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M16 10V18M16 22V22.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}

const initialForm = {
  fullName: "",
  classLevel: "",
  studentPhone: "",
  parentPhone: "",
  subjectInterest: "",
  message: "",
};

const classOptions = [
  { value: "9", label: "Class 9" },
  { value: "10", label: "Class 10" },
  { value: "11", label: "Class 11" },
  { value: "12", label: "Class 12" },
];

const subjectOptions = [
  { value: "Mathematics", label: "Mathematics" },
  { value: "Science", label: "Science" },
  { value: "Social Science", label: "Social Science" },
  { value: "English", label: "English" },
  { value: "All Subjects", label: "All Subjects" },
];

export default function Apply() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        return value.trim().length < 2 ? "Name must be at least 2 characters" : "";
      case "classLevel":
        return value ? "" : "Please select a class";
      case "studentPhone":
        return value.trim().length < 10 ? "Enter a valid phone number" : "";
      case "parentPhone":
        return value.trim().length < 10 ? "Enter a valid phone number" : "";
      case "subjectInterest":
        return value ? "" : "Please select a subject";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) {
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {};
    Object.keys(initialForm).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setForm(initialForm);
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="apply-page">
      <div className="apply-container">
        <header className="apply-header mb-8">
          <h1 className="type-title1 text-label mb-3">Apply Now</h1>
          <p className="type-body text-secondary">
            Fill the form and we'll contact you shortly.
          </p>
        </header>

        <form className="apply-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">
                Full Name <span className="text-red" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Student name"
                required
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                aria-invalid={!!errors.fullName}
                className="form-input"
                disabled={loading}
              />
              {errors.fullName && (
                <p id="fullName-error" className="form-error" role="alert">
                  <ExclamationCircle className="icon icon--inline" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="classLevel" className="form-label">
                Class <span className="text-red" aria-hidden="true">*</span>
              </label>
              <select
                id="classLevel"
                name="classLevel"
                value={form.classLevel}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                aria-describedby={errors.classLevel ? "classLevel-error" : undefined}
                aria-invalid={!!errors.classLevel}
                className="form-input"
                disabled={loading}
              >
                <option value="">Select</option>
                {classOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.classLevel && (
                <p id="classLevel-error" className="form-error" role="alert">
                  <ExclamationCircle className="icon icon--inline" />
                  {errors.classLevel}
                </p>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="studentPhone" className="form-label">
                Student Phone <span className="text-red" aria-hidden="true">*</span>
              </label>
              <input
                type="tel"
                id="studentPhone"
                name="studentPhone"
                value={form.studentPhone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Phone number"
                required
                aria-describedby={errors.studentPhone ? "studentPhone-error" : undefined}
                aria-invalid={!!errors.studentPhone}
                className="form-input"
                disabled={loading}
              />
              {errors.studentPhone && (
                <p id="studentPhone-error" className="form-error" role="alert">
                  <ExclamationCircle className="icon icon--inline" />
                  {errors.studentPhone}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="parentPhone" className="form-label">
                Parent Phone <span className="text-red" aria-hidden="true">*</span>
              </label>
              <input
                type="tel"
                id="parentPhone"
                name="parentPhone"
                value={form.parentPhone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Parent number"
                required
                aria-describedby={errors.parentPhone ? "parentPhone-error" : undefined}
                aria-invalid={!!errors.parentPhone}
                className="form-input"
                disabled={loading}
              />
              {errors.parentPhone && (
                <p id="parentPhone-error" className="form-error" role="alert">
                  <ExclamationCircle className="icon icon--inline" />
                  {errors.parentPhone}
                </p>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="subjectInterest" className="form-label">
              Subject Interest <span className="text-red" aria-hidden="true">*</span>
            </label>
            <select
              id="subjectInterest"
              name="subjectInterest"
              value={form.subjectInterest}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-describedby={errors.subjectInterest ? "subjectInterest-error" : undefined}
              aria-invalid={!!errors.subjectInterest}
              className="form-input"
              disabled={loading}
            >
              <option value="">Select subject</option>
              {subjectOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.subjectInterest && (
              <p id="subjectInterest-error" className="form-error" role="alert">
                <ExclamationCircle className="icon icon--inline" />
                {errors.subjectInterest}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">
              Optional Message
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Any additional info..."
              rows={4}
              className="form-input"
              disabled={loading}
            />
          </div>

          {/* Status Messages */}
          {status === "success" && (
            <div className="status-message status-message--success" role="status" aria-live="polite">
              <CheckmarkSeal className="icon icon--inline" />
              <span>Application submitted successfully!</span>
            </div>
          )}
          {status === "error" && (
            <div className="status-message status-message--error" role="alert" aria-live="assertive">
              <ExclamationCircle className="icon icon--inline" />
              <span>Something went wrong. Please try again.</span>
            </div>
          )}

          <button type="submit" className="btn-primary full-width" disabled={loading}>
            {loading && <ArrowClockwise className="icon icon--inline icon--spin" />}
            <span>{loading ? "Submitting..." : "Submit Application"}</span>
          </button>
        </form>
      </div>
    </main>
  );
}