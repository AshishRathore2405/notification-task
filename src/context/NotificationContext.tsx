import { createContext, useContext, useReducer, type ReactNode } from "react";

import type { Notification, Status } from "../types/notification";

import { notifications as initialNotifications } from "../Data/Notification";
import { notificationReducer } from "./NotificationReducer";

interface NotificationContextType {
  notifications: Notification[];

  addNotification: (notification: Notification) => void;

  updateStatus: (id: number, status: Status) => void;

  getNotificationById: (id: number) => Notification | undefined;
}

const NotificationContext = createContext<NotificationContextType | null>(null);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(notificationReducer, {
    notifications: initialNotifications,
  });

  const addNotification = (notification: Notification) => {
    dispatch({
      type: "ADD_NOTIFICATION",
      payload: notification,
    });
  };

  const updateStatus = (id: number, status: Status) => {
    dispatch({
      type: "UPDATE_STATUS",
      payload: { id, status },
    });
  };

  const getNotificationById = (id: number) => {
    return state.notifications.find((item) => item.id === id);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications: state.notifications,
        addNotification,
        updateStatus,
        getNotificationById,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error("useNotification must be used inside NotificationProvider");
  }

  return context;
};
