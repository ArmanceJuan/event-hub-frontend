import React, { useState } from "react";
import { useAuth } from "../../store/AuthContext";
import { PasswordField } from "../../userpassword/components/PasswordField";
import { validatePassword } from "../../userpassword/components/PasswordValidator";

export const ProfilePage: React.FC = () => {
  const { currentUser, updateUser, logout } = useAuth();

  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    firstName: currentUser?.firstName || "",
    lastName: currentUser?.lastName || "",
    email: currentUser?.email || "",
    password: "",
    confirmPassword: "",
  });

  if (!currentUser) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Profil</h2>
        <p>Veuillez vous connecter pour accéder à votre profil.</p>
      </div>
    );
  }

  const handleChange = (field: keyof typeof formData) => (value: string) => {
    setFormData({ ...formData, [field]: value });
    setMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // Validation du nouveau mot de passe s'il est saisi
    if (formData.password) {
      if (!validatePassword(formData.password)) {
        setMessage("Le nouveau mot de passe ne respecte pas les critères");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setMessage("Les mots de passe ne correspondent pas");
        return;
      }
    }

    const updatedUser = {
      ...currentUser,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      ...(formData.password && { password: formData.password }),
    };

    updateUser(updatedUser);
    setMessage("Profil mis à jour avec succès !");
    setEditing(false);
    setFormData({ ...formData, password: "", confirmPassword: "" });
  };

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>
        Profil de {currentUser.firstName} {currentUser.lastName}
      </h2>

      {message && (
        <div
          style={{
            color: message.includes("succès") ? "green" : "red",
            marginBottom: "20px",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          {message}
        </div>
      )}

      {!editing ? (
        <div>
          <p>
            <strong>Prénom :</strong> {currentUser.firstName}
          </p>
          <p>
            <strong>Nom :</strong> {currentUser.lastName}
          </p>
          <p>
            <strong>Email :</strong> {currentUser.email}
          </p>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <button
              onClick={() => setEditing(true)}
              style={{
                padding: "12px 24px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "1em",
              }}
            >
              Modifier le profil
            </button>

            <button
              onClick={logout}
              style={{
                marginLeft: "15px",
                padding: "12px 24px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "1em",
              }}
            >
              Déconnexion
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "16px" }}>
            <label>Prénom</label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => handleChange("firstName")(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label>Nom</label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => handleChange("lastName")(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email")(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <PasswordField
            label="Nouveau mot de passe (laisser vide pour conserver l'ancien)"
            value={formData.password}
            onChange={handleChange("password")}
          />

          <div style={{ marginBottom: "16px" }}>
            <label>Confirmer le nouveau mot de passe</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword")(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              type="submit"
              style={{
                padding: "12px 30px",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
              Enregistrer
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setMessage(null);
                setFormData({
                  firstName: currentUser.firstName,
                  lastName: currentUser.lastName,
                  email: currentUser.email,
                  password: "",
                  confirmPassword: "",
                });
              }}
              style={{
                padding: "12px 30px",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
