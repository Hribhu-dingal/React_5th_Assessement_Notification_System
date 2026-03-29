import { useSelector } from "react-redux";
import NotificationItem from "./NotificationItem";
import type { RootState } from "../typescript/type/redux.type";
import { AnimatePresence } from "framer-motion";
import { Box } from "@mui/material";

const NotificationContainer = () => {
  const notifications = useSelector(
    (state: RootState) => state.notification.notifications
  );

  return (
    <Box
      sx={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
      }}
    >
      <AnimatePresence>
        {notifications.map((n) => (
          <NotificationItem key={n.id} notification={n} />
        ))}
      </AnimatePresence>
    </Box>
  );
};

export default NotificationContainer;