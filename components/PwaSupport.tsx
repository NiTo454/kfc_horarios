"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useOnlineStatus } from "@/lib/use-online-status";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export function PwaSupport() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [error, setError] = useState("");
  const online = useOnlineStatus();
  const standalone = useSyncExternalStore(
    (callback) => {
      const media = window.matchMedia("(display-mode: standalone)");
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    () => window.matchMedia("(display-mode: standalone)").matches,
    () => false,
  );

  useEffect(() => {
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  useEffect(() => {
    if (!online || !("serviceWorker" in navigator)) return;
    void navigator.serviceWorker
      .register("/sw.js")
      .then(() => setError(""))
      .catch((registrationError: unknown) => {
        console.error("No se pudo activar el soporte sin conexión.", registrationError);
        setError("No pudimos preparar el acceso sin conexión en este navegador.");
      });
  }, [online]);

  async function handleInstall() {
    if (!installPrompt) return;
    setError("");
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } catch (installError: unknown) {
      console.error("No se pudo completar la instalación de Turno.", installError);
      setError("No se pudo iniciar la instalación. Inténtalo desde el menú del navegador.");
    } finally {
      setInstallPrompt(null);
    }
  }

  return (
    <aside className="pwa-support" aria-label="Estado de conexión e instalación">
      <span className={`pwa-connection ${online ? "is-online" : "is-offline"}`} role="status">
        <span aria-hidden="true" />
        {online ? "Con conexión" : "Sin conexión"}
      </span>
      {installPrompt && !installed && !standalone && (
        <button type="button" className="pwa-install-button" onClick={() => void handleInstall()}>
          Instalar app
        </button>
      )}
      {!installed && !standalone && !installPrompt && (
        <details className="pwa-install-help">
          <summary>¿Cómo instalar?</summary>
          <p>
            Abre el menú de tu navegador y elige <strong>Instalar aplicación</strong> o{" "}
            <strong>Agregar a pantalla de inicio</strong>.
          </p>
        </details>
      )}
      {(installed || standalone) && <span className="pwa-installed">App instalada</span>}
      {error && <span className="pwa-error" role="alert">{error}</span>}
    </aside>
  );
}
