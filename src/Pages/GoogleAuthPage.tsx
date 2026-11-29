
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import GoogleLoginButton from "../Components/GoogleLoginButton";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_ORIGIN = new URL(BACKEND_URL).origin;

const GoogleAuthPage: React.FC = () => {
  const navigate = useNavigate();
  const popupRef = useRef<Window | null>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {

      // 1. Accept messages only from our backend.
      if (event.origin !== BACKEND_ORIGIN) {
        return;
      }

      // 2. Accept messages only from our opened popup.
      if (event.source !== popupRef.current) {
        return;
      }

      // 3. Validate the message structure.
      if (
        !event.data ||
        typeof event.data.token !== "string" ||
        event.data.token.length === 0
      ) {
        return;
      }

      // 4. Store our JournalApp JWT.
      localStorage.setItem("jwt", event.data.token);

      // 5. Navigate after successful authentication.
      navigate("/home");
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [navigate]);

  return (
    <GoogleLoginButton
      onPopupOpen={(popup) => {
        popupRef.current = popup;
      }}
    />
  );
};

export default GoogleAuthPage;
