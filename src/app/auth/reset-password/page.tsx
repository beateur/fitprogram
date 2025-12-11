import { Metadata } from "next";
import { ResetPasswordForm } from "./reset-form";

export const metadata: Metadata = {
  title: "Réinitialiser le mot de passe",
  description: "Réinitialisez votre mot de passe FitProgram.",
};

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Mot de passe oublié ?</h1>
          <p className="text-muted-foreground mt-2">
            Entrez votre email pour recevoir un lien de réinitialisation
          </p>
        </div>

        <ResetPasswordForm />
      </div>
    </div>
  );
}
