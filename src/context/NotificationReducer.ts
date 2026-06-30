import type { Notification, Status } from "../types/notification";

export interface NotificationState {
  notifications: Notification[];
}

export type NotificationAction =
  | {
      type: "ADD_NOTIFICATION";
      payload: Notification;
    }
  | {
      type: "UPDATE_STATUS";
      payload: {
        id: number;
        status: Status;
      };
    };

export const notificationReducer = (
  state: NotificationState,
  action: NotificationAction,
): NotificationState => {
  switch (action.type) {
    case "ADD_NOTIFICATION":
      return {
        ...state,
        notifications: [action.payload, ...state.notifications],
      };

    case "UPDATE_STATUS":
      return {
        ...state,
        notifications: state.notifications.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                status: action.payload.status,
              }
            : item,
        ),
      };

    default:
      return state;
  }
};
