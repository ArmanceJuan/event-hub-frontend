import React, { useState } from "react";
import { useAuth } from "../../store/AuthContext";
import { PasswordField } from "../../userpassword/components/PasswordField";
import { validatePassword } from "../../userpassword/components/PasswordValidator";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export const RegisterForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [touched, setTouched] = useState({
    firstName: false,
    lastName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const auth = useAuth?.() || {
    register: (user: any) => console.log("Registered (test mode):", user),
  };
  const { register } = auth;

  const handleChange = (field: keyof FormData) => (value: string) => {
    setFormData({ ...formData, [field]: value });
    setSuccessMessage(null);
  };

  const handleBlur = (field: keyof typeof touched) => () => {
    setTouched({ ...touched, [field]: true });
  };

  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};

    if (!formData.firstName.trim()) errors.firstName = "Le prénom est requis";
    if (!formData.lastName.trim()) errors.lastName = "Le nom est requis";

    if (!formData.email.trim()) {
      errors.email = "L'email est requis";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "L'email n'est pas valide";
    }

    if (!validatePassword(formData.password)) {
      errors.password = "Le mot de passe ne respecte pas les critères";
    }

    if (
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      errors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    return errors;
  };

  const errors = validateForm();
  const isValid = Object.keys(errors).length === 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (isValid) {
      register({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      setSuccessMessage("Inscription réussie ! Bienvenue sur EventHub !");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{ maxWidth: "400px", margin: "0 auto" }}
    >
      <h2 style={{ textAlign: "center" }}>Inscription</h2>

      {successMessage && (
        <div
          style={{ color: "green", marginBottom: "16px", textAlign: "center" }}
        >
          {successMessage}
        </div>
      )}

      {submitAttempted && !isValid && (
        <div
          style={{ color: "red", marginBottom: "16px", textAlign: "center" }}
        >
          Veuillez corriger les erreurs ci-dessus
        </div>
      )}

      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="firstName">Prénom</label>
        <input
          id="firstName"
          type="text"
          value={formData.firstName}
          onChange={(e) => handleChange("firstName")(e.target.value)}
          onBlur={handleBlur("firstName")}
          aria-label="Prénom"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        {touched.firstName && errors.firstName && (
          <p style={{ color: "red", fontSize: "0.9em" }}>{errors.firstName}</p>
        )}
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="lastName">Nom</label>
        <input
          id="lastName"
          type="text"
          value={formData.lastName}
          onChange={(e) => handleChange("lastName")(e.target.value)}
          onBlur={handleBlur("lastName")}
          aria-label="Nom"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        {touched.lastName && errors.lastName && (
          <p style={{ color: "red", fontSize: "0.9em" }}>{errors.lastName}</p>
        )}
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange("email")(e.target.value)}
          onBlur={handleBlur("email")}
          aria-label="Email"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        {touched.email && errors.email && (
          <p style={{ color: "red", fontSize: "0.9em" }}>{errors.email}</p>
        )}
      </div>

      <PasswordField
        label="Mot de passe"
        value={formData.password}
        onChange={handleChange("password")}
        onBlur={handleBlur("password")}
      />
      {touched.password && errors.password && (
        <p style={{ color: "red", fontSize: "0.9em", marginTop: "4px" }}>
          {errors.password}
        </p>
      )}

      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
        <input
          id="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => handleChange("confirmPassword")(e.target.value)}
          onBlur={handleBlur("confirmPassword")}
          aria-label="Confirmer le mot de passe"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        {touched.confirmPassword && errors.confirmPassword && (
          <p style={{ color: "red", fontSize: "0.9em" }}>
            {errors.confirmPassword}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={!isValid}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: isValid ? "#007bff" : "#ccc",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: isValid ? "pointer" : "not-allowed",
        }}
      >
        S'inscrire
      </button>
    </form>
  );
};
