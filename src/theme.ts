import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#0078d4",
      light: "#eff6fc",
      dark: "#005a9e",
      contrastText: "#ffffff",
    },
    success: { main: "#107c10", light: "#dff6dd" },
    warning: { main: "#d83b01", light: "#fed9cc" },
    error: { main: "#a4262c", light: "#fde7e9" },
    background: { default: "#f3f2f1", paper: "#ffffff" },
    divider: "#edebe9",
    text: {
      primary: "#201f1e",
      secondary: "#605e5c",
      disabled: "#a19f9d",
    },
  },
  typography: {
    fontFamily:
      '"Segoe UI", -apple-system, BlinkMacSystemFont, "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif',
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", fontWeight: 600, borderRadius: 6 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: "none", border: "1px solid #edebe9", borderRadius: 8 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        elevation1: {
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 500, fontSize: "0.72rem" },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          "&.Mui-selected": {
            backgroundColor: "#eff6fc",
            "&:hover": { backgroundColor: "#ddeefb" },
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 600,
          backgroundColor: "#faf9f8",
          fontSize: "0.75rem",
          color: "#605e5c",
          borderBottom: "1px solid #edebe9",
        },
        body: {
          borderBottom: "1px solid #f3f2f1",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:last-child td": { borderBottom: 0 },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 6 },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        "html, body, #root": {
          height: "100%",
          margin: 0,
          padding: 0,
        },
      },
    },
  },
});
