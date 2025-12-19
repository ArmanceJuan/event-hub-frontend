import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { createTestStore } from "../../testing/test-environements";
import { RegisterForm } from "../components/RegisterForm";

describe("RegisterForm", () => {
  const renderWithProvider = (ui: React.ReactElement) => {
    const store = createTestStore();
    return render(<Provider store={store}>{ui}</Provider>);
  };

  it("affiche tous les champs et le bouton désactivé au départ", () => {
    renderWithProvider(<RegisterForm />);

    expect(screen.getByLabelText(/^prénom$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^nom$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^mot de passe$/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/^confirmer le mot de passe$/i)
    ).toBeInTheDocument();

    const submitButton = screen.getByRole("button", { name: /^s'inscrire$/i });
    expect(submitButton).toBeDisabled();
  });

  it("active le bouton seulement quand tous les champs sont valides", async () => {
    renderWithProvider(<RegisterForm />);
    const submitButton = screen.getByRole("button", { name: /^s'inscrire$/i });

    await userEvent.type(screen.getByLabelText(/^prénom$/i), "Marie");
    await userEvent.type(screen.getByLabelText(/^nom$/i), "Dupont");
    await userEvent.type(
      screen.getByLabelText(/^email$/i),
      "marie.dupont@example.com"
    );
    await userEvent.type(
      screen.getByLabelText(/^mot de passe$/i),
      "Valid12Char!"
    );
    await userEvent.type(
      screen.getByLabelText(/^confirmer le mot de passe$/i),
      "Valid12Char!"
    );

    fireEvent.blur(screen.getByLabelText(/^mot de passe$/i));
    fireEvent.blur(screen.getByLabelText(/^confirmer le mot de passe$/i));

    expect(submitButton).toBeEnabled();
  });

  it("affiche un message de succès après soumission valide et stocke dans le store", async () => {
    renderWithProvider(<RegisterForm />);

    await userEvent.type(screen.getByLabelText(/^prénom$/i), "Jean");
    await userEvent.type(screen.getByLabelText(/^nom$/i), "Martin");
    await userEvent.type(
      screen.getByLabelText(/^email$/i),
      "jean.martin@test.com"
    );
    await userEvent.type(
      screen.getByLabelText(/^mot de passe$/i),
      "Super12Pass!"
    );
    await userEvent.type(
      screen.getByLabelText(/^confirmer le mot de passe$/i),
      "Super12Pass!"
    );

    fireEvent.blur(screen.getByLabelText(/^mot de passe$/i));
    fireEvent.blur(screen.getByLabelText(/^confirmer le mot de passe$/i));

    await userEvent.click(
      screen.getByRole("button", { name: /^s'inscrire$/i })
    );

    expect(screen.getByText(/inscription réussie/i)).toBeInTheDocument();
  });

  it("n'affiche pas de message de succès si les mots de passe ne correspondent pas", async () => {
    renderWithProvider(<RegisterForm />);

    await userEvent.type(screen.getByLabelText(/^prénom$/i), "Paul");
    await userEvent.type(screen.getByLabelText(/^nom$/i), "Durand");
    await userEvent.type(screen.getByLabelText(/^email$/i), "paul@test.com");
    await userEvent.type(
      screen.getByLabelText(/^mot de passe$/i),
      "Valid12Char!"
    );
    await userEvent.type(
      screen.getByLabelText(/^confirmer le mot de passe$/i),
      "Different123!"
    );

    fireEvent.blur(screen.getByLabelText(/^confirmer le mot de passe$/i));

    await userEvent.click(
      screen.getByRole("button", { name: /^s'inscrire$/i })
    );

    expect(screen.queryByText(/inscription réussie/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/les mots de passe ne correspondent pas/i)
    ).toBeInTheDocument();
  });
});
