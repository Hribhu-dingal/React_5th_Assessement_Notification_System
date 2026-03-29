import { Box, Button, Container, Typography } from "@mui/material";
import { useNotification } from "../hooks/useNotification";

const Demo = () => {
  const { notify } = useNotification();

  return (
    <Container
      sx={{
        backgroundColor: "#fff",
        borderRadius: 4,
        boxShadow: 4,
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        justifyContent: "center",
        mt: 8,
      }}
      maxWidth={"xs"}
    >
      <Typography variant="h4" sx={{ textAlign: "center" }}>
        Notification System
      </Typography>

      <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
        <Button
          onClick={() => notify("Success!", "success")}
          sx={{
            bgcolor: "success.main",
            color: "#fff",
            transition: "all 0.3s ease",
            "&:hover": {
              bgcolor: "success.dark",
              transform: "scale(1.05)",
            },
          }}
        >
          Success
        </Button>

        <Button
          onClick={() => notify("Error occurred!", "error")}
          sx={{
            bgcolor: "error.main",
            color: "#fff",
            transition: "all 0.3s ease",
            "&:hover": {
              bgcolor: "error.dark",
              transform: "scale(1.05)",
            },
          }}
        >
          Error
        </Button>

        <Button
          onClick={() => notify("This is info!", "info")}
          sx={{
            bgcolor: "info.main",
            color: "#fff",
            transition: "all 0.3s ease",
            "&:hover": {
              bgcolor: "info.dark",
              transform: "scale(1.05)",
            },
          }}
        >
          Info
        </Button>

        <Button
          onClick={() => notify("Warning!", "warning")}
          sx={{
            bgcolor: "warning.main",
            color: "#000",
            transition: "all 0.3s ease",
            "&:hover": {
              bgcolor: "warning.dark",
              transform: "scale(1.05)",
            },
          }}
        >
          Warning
        </Button>
      </Box>
    </Container>
  );
};

export default Demo;
