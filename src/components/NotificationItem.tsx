import { motion } from "framer-motion";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { removeNotification } from "../store/slice/notification.slice";
import { Box, Typography, IconButton } from "@mui/material";

const NotificationItem = ({ notification }: any) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(removeNotification(notification.id));
    }, 3000);

    return () => clearTimeout(timer);
  }, [dispatch, notification.id]);

  
  const getStyles = () => {
    switch (notification.type) {
      case "success":
        return { bgcolor: "success.main", color: "white" };
      case "error":
        return { bgcolor: "error.main", color: "white" };
      case "warning":
        return { bgcolor: "warning.main", color: "black" };
      case "info":
      default:
        return { bgcolor: "info.main", color: "white" };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
    >
      <Box
        sx={{
          ...getStyles(),
          px: 2,
          py: 1.5,
          borderRadius: 2,
          boxShadow: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minWidth: 250,
        }}
      >
        <Typography>{notification.message}</Typography>

        <IconButton
          size="small"
          onClick={() => dispatch(removeNotification(notification.id))}
          sx={{ color: "inherit" }}
        >
          ✕
        </IconButton>
      </Box>
    </motion.div>
  );
};

export default NotificationItem;