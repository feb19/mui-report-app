import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Badge,
  Divider,
} from "@mui/material";
import {
  GridViewOutlined,
  AssignmentOutlined,
  CheckCircleOutlined,
} from "@mui/icons-material";
import type { ViewType } from "../types";

const DRAWER_WIDTH = 240;

interface NavItem {
  view: ViewType;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { view: "dashboard", label: "ダッシュボード", icon: <GridViewOutlined /> },
  { view: "reports", label: "回答待ちレポート", icon: <AssignmentOutlined /> },
  { view: "results", label: "回答結果", icon: <CheckCircleOutlined /> },
];

interface NavigationProps {
  currentView: ViewType;
  pendingCount: number;
  onNavigate: (view: ViewType) => void;
}

export function Navigation({ currentView, pendingCount, onNavigate }: NavigationProps) {
  const isActive = (view: ViewType) =>
    currentView === view ||
    (currentView === "answer" && view === "reports") ||
    (currentView === "resultDetail" && view === "results");

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          backgroundColor: "#faf9f8",
          borderRight: "1px solid #edebe9",
        },
      }}
    >
      <Box sx={{ px: 2, py: 2.5 }}>
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 700, color: "primary.main", lineHeight: 1.3 }}
        >
          ReportHub
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
          レポート管理システム
        </Typography>
      </Box>

      <Divider />

      <List sx={{ px: 1, py: 1.5, flex: 1 }}>
        {navItems.map((item) => {
          const active = isActive(item.view);
          const showBadge = item.view === "reports" && pendingCount > 0;
          return (
            <ListItemButton
              key={item.view}
              selected={active}
              onClick={() => onNavigate(item.view)}
              sx={{ mb: 0.5 }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: active ? "primary.main" : "text.secondary",
                }}
              >
                {showBadge ? (
                  <Badge badgeContent={pendingCount} color="error" max={99}>
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    style: {
                      fontSize: 13,
                      fontWeight: active ? 600 : 500,
                      color: active ? "var(--mui-palette-primary-main)" : undefined,
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ p: 2, borderTop: "1px solid #edebe9" }}>
        <Typography variant="caption" color="text.disabled">
          v1.0.0
        </Typography>
      </Box>
    </Drawer>
  );
}
