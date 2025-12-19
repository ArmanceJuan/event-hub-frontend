import React, { useState } from "react";
import { useAuth } from "../../store/AuthContext";
import { PasswordField } from "../../userpassword/components/PasswordField";

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const { login, currentUser } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const success = login(email.trim(), password);
    if (success) {
      setMessage("Connexion réussie !");
    } else {
      setMessage("Email ou mot de passe incorrect");
    }
  };

  if (currentUser) {
    return (
      <div style={{ textAlign: "center", maxWidth: "400px", margin: "0 auto" }}>
        <p>Vous êtes déjà connecté en tant que {currentUser.email}</p>
      </div>
    );
  }

  const isFilled = email.trim() !== "" && password.trim() !== "";

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: "400px", margin: "0 auto" }}
    >
      <h2 style={{ textAlign: "center" }}>Connexion</h2>

      {message && (
        <div
          style={{
            color: message.includes("réussie") ? "green" : "red",
            marginBottom: "16px",
            textAlign: "center",
          }}
        >
          {message}
        </div>
      )}

      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
          aria-label="Email"
        />
      </div>

      <PasswordField
        label="Mot de passe"
        value={password}
        onChange={setPassword}
      />

      <button
        type="submit"
        disabled={!isFilled}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: isFilled ? "#007bff" : "#ccc",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: isFilled ? "pointer" : "not-allowed",
          marginTop: "16px",
        }}
      >
        Se connecter
      </button>
    </form>
  );
};
