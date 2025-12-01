import React from "react";
import { useNotification } from "./NotificationContext";

export default function NotificationBar() {
  const { message } = useNotification();

  if (!message) return null;

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-4 py-3 text-center bg-green-600 text-white font-semibold shadow-md">
      {message}
    </div>
  );
}
