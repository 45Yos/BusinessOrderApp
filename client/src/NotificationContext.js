import React, { createContext, useContext, useState } from "react";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [message, setMessage] = useState("");

  const showNotification = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000); // נעלם אחרי 3 שניות
  };

  return (
    <NotificationContext.Provider value={{ message, showNotification }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotification = () => useContext(NotificationContext);
