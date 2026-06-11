import {
  Box,
  Typography,
  Paper,
  Chip,
  LinearProgress,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import {
  AssignmentOutlined,
  CheckCircleOutlined,
  AccessTimeOutlined,
  PeopleOutlined,
  ArrowForwardOutlined,
  FiberManualRecord,
} from "@mui/icons-material";
import type { Answer, Report } from "../types";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  highlight?: boolean;
}

function StatCard({ label, value, icon, highlight }: StatCardProps) {
  return (
    <Paper
      sx={{
        p: 2.5,
        height: "100%",
        backgroundColor: highlight ? "primary.light" : "background.paper",
        border: "1px solid",
        borderColor: highlight ? "primary.main" : "divider",
        borderRadius: 2,
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
        <Box
          sx={{
            color: highlight ? "primary.main" : "text.secondary",
            display: "flex",
            alignItems: "center",
          }}
        >
          {icon}
        </Box>
      </Box>
      <Typography
        variant="h4"
        fontWeight={700}
        color={highlight ? "primary.main" : "text.primary"}
        lineHeight={1}
        mb={0.5}
      >
        {value}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
    </Paper>
  );
}

interface DashboardProps {
  reports: Report[];
  answers: Answer[];
  onNavigate: (view: "reports" | "results") => void;
}

export function Dashboard({ reports, answers, onNavigate }: DashboardProps) {
  const totalReports = reports.length + answers.length;
  const pendingReports = reports.filter((r) => r.status === "pending");
  const answeredCount = answers.length;
  const responseRate =
    totalReports > 0 ? Math.round((answeredCount / totalReports) * 100) : 0;

  const categoryCount = reports.reduce(
    (acc, r) => ({ ...acc, [r.category]: (acc[r.category] || 0) + 1 }),
    {} as Record<string, number>
  );

  const urgentReports = pendingReports
    .filter((r) => r.dueDate.getTime() - Date.now() < 3 * 24 * 60 * 60 * 1000)
    .slice(0, 5);

  const recentAnswers = [...answers]
    .sort((a, b) => b.answeredAt.getTime() - a.answeredAt.getTime())
    .slice(0, 5);

  const getDaysLeft = (d: Date) =>
    Math.ceil((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <Box sx={{ flex: 1, p: 4, overflowY: "auto" }}>
      <Box sx={{ mb: 3.5 }}>
        <Typography variant="h5" gutterBottom>
          ダッシュボード
        </Typography>
        <Typography variant="body2" color="text.secondary">
          レポートの収集状況と最新情報を確認できます
        </Typography>
      </Box>

      {/* 統計カード */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 2,
          mb: 4,
        }}
      >
        <StatCard
          label="回答待ちレポート"
          value={pendingReports.length}
          icon={<AssignmentOutlined fontSize="medium" />}
          highlight
        />
        <StatCard
          label="回答済みレポート"
          value={answeredCount}
          icon={<CheckCircleOutlined fontSize="medium" />}
        />
        <StatCard
          label="期限間近（3日以内）"
          value={urgentReports.length}
          icon={<AccessTimeOutlined fontSize="medium" />}
        />
        <StatCard
          label="回答率"
          value={`${responseRate}%`}
          icon={<PeopleOutlined fontSize="medium" />}
        />
      </Box>

      {/* コンテンツグリッド */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 2.5,
        }}
      >
        {/* 期限間近 */}
        <Paper sx={{ border: "1px solid", borderColor: "divider", overflow: "hidden" }}>
          <Box
            sx={{
              px: 2.5,
              py: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="subtitle2">期限間近のレポート</Typography>
            <Typography
              variant="caption"
              color="primary.main"
              sx={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 0.5 }}
              onClick={() => onNavigate("reports")}
            >
              すべて見る <ArrowForwardOutlined fontSize="inherit" />
            </Typography>
          </Box>
          <Divider />

          {urgentReports.length === 0 ? (
            <Box sx={{ p: 3 }}>
              <Typography variant="body2" color="text.secondary">
                期限間近のレポートはありません
              </Typography>
            </Box>
          ) : (
            <List dense disablePadding>
              {urgentReports.map((r) => {
                const days = getDaysLeft(r.dueDate);
                return (
                  <ListItemButton
                    key={r.id}
                    divider
                    onClick={() => onNavigate("reports")}
                    sx={{ py: 1.5 }}
                  >
                    <ListItemText
                      primary={r.title}
                      secondary={r.category}
                      primaryTypographyProps={{ fontSize: 13, fontWeight: 500 }}
                      secondaryTypographyProps={{ fontSize: 11 }}
                    />
                    <Chip
                      label={days <= 0 ? "期限切れ" : `あと${days}日`}
                      size="small"
                      color={days <= 1 ? "error" : "warning"}
                      sx={{ ml: 1 }}
                    />
                  </ListItemButton>
                );
              })}
            </List>
          )}

          <Box sx={{ px: 2.5, py: 2, borderTop: "1px solid", borderColor: "divider" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography variant="caption" color="text.secondary">
                全体の回答進捗
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {responseRate}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={responseRate}
              sx={{ borderRadius: 1, height: 6 }}
            />
          </Box>
        </Paper>

        {/* 最近の回答 + カテゴリ */}
        <Paper sx={{ border: "1px solid", borderColor: "divider", overflow: "hidden" }}>
          <Box
            sx={{
              px: 2.5,
              py: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="subtitle2">最近の回答</Typography>
            <Typography
              variant="caption"
              color="primary.main"
              sx={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 0.5 }}
              onClick={() => onNavigate("results")}
            >
              すべて見る <ArrowForwardOutlined fontSize="inherit" />
            </Typography>
          </Box>
          <Divider />

          {recentAnswers.length === 0 ? (
            <Box sx={{ p: 3 }}>
              <Typography variant="body2" color="text.secondary">
                まだ回答はありません
              </Typography>
            </Box>
          ) : (
            <List dense disablePadding>
              {recentAnswers.map((a) => (
                <ListItemButton
                  key={a.id}
                  divider
                  onClick={() => onNavigate("results")}
                  sx={{ py: 1.5 }}
                >
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <CheckCircleOutlined fontSize="small" color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary={a.reportTitle}
                    secondary={`${a.answeredAt.toLocaleDateString("ja-JP")} ${a.answeredAt.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}`}
                    primaryTypographyProps={{ fontSize: 13, fontWeight: 500 }}
                    secondaryTypographyProps={{ fontSize: 11 }}
                  />
                  <Chip label="回答済" size="small" color="success" variant="outlined" />
                </ListItemButton>
              ))}
            </List>
          )}

          <Divider />
          <Box sx={{ px: 2.5, py: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              カテゴリ別レポート数
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 1,
              }}
            >
              {Object.entries(categoryCount).map(([cat, count]) => (
                <Box
                  key={cat}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1.5,
                    py: 1,
                    backgroundColor: "grey.50",
                    borderRadius: 1.5,
                  }}
                >
                  <Typography variant="caption" color="text.secondary" noWrap>
                    {cat}
                  </Typography>
                  <Chip label={count} size="small" color="primary" sx={{ ml: 0.5, height: 20, fontSize: "0.7rem" }} />
                </Box>
              ))}
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
