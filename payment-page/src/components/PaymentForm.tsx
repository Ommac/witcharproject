import React, { useState } from "react";

export interface PaymentFormValues {
  userId: string;
  amount: string;
  location: string;
  device: string;
  browser: string;
  source: string;
  age: string;
  ipAddress: string;
  mobileNumber: string;
}

interface PaymentFormProps {
  onSubmit: (values: PaymentFormValues) => Promise<void> | void;
  disabled: boolean;
}

const defaultValues: PaymentFormValues = {
  userId: "",
  amount: "",
  location: "india",
  device: "mobile",
  browser: "",
  source: "",
  age: "",
  ipAddress: "",
  mobileNumber: ""
};

const PaymentForm: React.FC<PaymentFormProps> = ({ onSubmit, disabled }) => {
  const [values, setValues] = useState<PaymentFormValues>(defaultValues);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === "mobileNumber") {
      // Numeric-only, max 10 digits
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    setValues((prev) => ({ ...prev, [name]: value }));
    setValidationError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { userId, amount, location, device, mobileNumber } = values;

    if (!userId.trim() || !amount.trim() || !location || !device || !mobileNumber.trim()) {
      setValidationError("Please fill in all required fields before submitting.");
      return;
    }

    const parsedAmount = Number(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setValidationError("Amount must be a number greater than 0.");
      return;
    }

    const digitsOnly = mobileNumber.replace(/\D/g, "");
    if (digitsOnly.length !== 10) {
      setValidationError("Mobile number must be exactly 10 digits.");
      return;
    }

    await onSubmit(values);

    // Reset form after successful submission attempt; any backend
    // errors will be communicated via parent component.
    setValues(defaultValues);
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h1 className="card-title">Payment Simulation</h1>
      <p className="card-subtitle">
        Submit a transaction and see the real-time fraud decision.
      </p>

      <div className="form-grid">
        <label className="field">
          <span className="field-label">User ID</span>
          <input
            type="text"
            name="userId"
            value={values.userId}
            onChange={handleChange}
            className="field-input"
            placeholder="e.g. user_123"
            disabled={disabled}
          />
        </label>

        <label className="field">
          <span className="field-label">Amount (USD)</span>
          <input
            type="number"
            name="amount"
            value={values.amount}
            onChange={handleChange}
            className="field-input"
            placeholder="e.g. 150"
            min={0}
            step="0.01"
            disabled={disabled}
          />
        </label>

        <label className="field">
          <span className="field-label">Location</span>
          <select
            name="location"
            value={values.location}
            onChange={handleChange}
            className="field-input"
            disabled={disabled}
          >
            <option value="india">India</option>
            <option value="us">USA</option>
            <option value="russia">Russia</option>
          </select>
        </label>

        <label className="field">
          <span className="field-label">Device</span>
          <select
            name="device"
            value={values.device}
            onChange={handleChange}
            className="field-input"
            disabled={disabled}
          >
            <option value="mobile">Mobile</option>
            <option value="desktop">Desktop</option>
          </select>
        </label>

        <label className="field">
          <span className="field-label">Mobile Number</span>
          <input
            type="tel"
            name="mobileNumber"
            value={values.mobileNumber}
            onChange={handleChange}
            className="field-input"
            placeholder="10-digit mobile number"
            disabled={disabled}
            inputMode="numeric"
            pattern="\d{10}"
          />
        </label>
      </div>

      <details className="advanced">
        <summary className="advanced-summary">Advanced details (optional)</summary>
        <div className="advanced-grid">
          <label className="field">
            <span className="field-label">Browser</span>
            <select
              name="browser"
              value={values.browser}
              onChange={handleChange}
              className="field-input"
              disabled={disabled}
            >
              <option value="">Select browser</option>
              <option value="chrome">Chrome</option>
              <option value="safari">Safari</option>
              <option value="firefox">Firefox</option>
            </select>
          </label>

          <label className="field">
            <span className="field-label">Source</span>
            <select
              name="source"
              value={values.source}
              onChange={handleChange}
              className="field-input"
              disabled={disabled}
            >
              <option value="">Select source</option>
              <option value="direct">Direct</option>
              <option value="seo">SEO</option>
              <option value="ads">Ads</option>
            </select>
          </label>

          <label className="field">
            <span className="field-label">Age</span>
            <input
              type="number"
              name="age"
              value={values.age}
              onChange={handleChange}
              className="field-input"
              placeholder="e.g. 32"
              min={0}
              disabled={disabled}
            />
          </label>

          <label className="field">
            <span className="field-label">IP Address</span>
            <input
              type="text"
              name="ipAddress"
              value={values.ipAddress}
              onChange={handleChange}
              className="field-input"
              placeholder="e.g. 203.0.113.42"
              disabled={disabled}
            />
          </label>
        </div>
      </details>

      {validationError && (
        <p className="form-error" role="alert">
          {validationError}
        </p>
      )}

      <button
        type="submit"
        className="primary-button"
        disabled={disabled}
      >
        {disabled ? "Processing Payment…" : "Submit Payment"}
      </button>
    </form>
  );
};

export default PaymentForm;

