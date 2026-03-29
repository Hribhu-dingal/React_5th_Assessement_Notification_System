import { configureStore } from "@reduxjs/toolkit";
import notificationReducer from "../store/slice/notification.slice";

export const store = configureStore({
  reducer: {
    notification: notificationReducer,
  },
});

