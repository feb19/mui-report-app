import {
  Box,
  Typography,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import {
  SearchOutlined,
  AssignmentOutlined,
  ArrowForwardOutlined,
  CalendarTodayOutlined,
} from "@mui/icons-material";
import { useState } from "react";
import type { Report } from "../types";

interface ReportListProps {
  reports: Report[];
  onSelectReport: (reportId: string) => void;
}

export function ReportList({ reports, onSelectReport }: ReportListProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categories = Array.from(new Set(reports.map((r) => r.category)));

  const filtered = reports.filter((r) => {
    const matchSearch =
      !search ||
      r.title.includes(search) ||
      r.category.includes(search) ||
      r.description.includes(search);
    const matchCategory =
      categoryFilter === "all" || r.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const getDaysLeft = (d: Date) =>
    Math.ceil((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  const getDueChip = (dueDate: Date) => {
    const days = getDaysLeft(dueDate);
    if (days < 0) return { label: "期限切れ", color: "error" as const };
    if (days === 0) return { label: "本日期限", color: "error" as const };
    if (days <= 3) return { label: `あと${days}日`, color: "warning" as const };
    return { label: `あと${days}日`, color: "default" as const };
  };

  return (
    <Box sx={{ flex: 1, p: 4, overflowY: "auto" }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          回答待ちレポート
        </Typography>
        <Typography variant="body2" color="text.secondary">
          回答が必要なレポートの一覧です。カードをクリックして回答を開始してください。
        </Typography>
      </Box>

      {/* ツールバー */}
      <Box sx={{ display: "flex", gap: 2, mb: 2.5, flexWrap: "wrap" }}>
        <TextField
          size="small"
          placeholder="レポートを検索..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1, minWidth: 200, maxWidth: 320 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlined fontSize="small" color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>カテゴリ</InputLabel>
          <Select
            value={categoryFilter}
            label="カテゴリ"
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="all">すべてのカテゴリ</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        {filtered.length} 件のレポート
      </Typography>

      {filtered.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 8,
            gap: 1.5,
            backgroundColor: "background.paper",
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <AssignmentOutlined sx={{ fontSize: 48, color: "text.disabled" }} />
          <Typography variant="body1" sx={{ color: "text.secondary", fontWeight: 500 }}>
            レポートが見つかりません
          </Typography>
          <Typography variant="body2" color="text.disabled">
            検索条件を変更してみてください
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 2,
          }}
        >
          {filtered.map((report) => {
            const due = getDueChip(report.dueDate);
            return (
              <Card
                key={report.id}
                sx={{
                  transition: "all 0.15s",
                  "&:hover": {
                    borderColor: "primary.main",
                    boxShadow: "0 4px 12px rgba(0,120,212,0.12)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardActionArea
                  onClick={() => onSelectReport(report.id)}
                  sx={{ height: "100%", alignItems: "flex-start", display: "flex", flexDirection: "column" }}
                >
                  <CardContent sx={{ width: "100%", p: 2.5 }}>
                    {/* ヘッダー */}
                    <Box sx={{ display: "flex", gap: 1, mb: 1.5, alignItems: "flex-start" }}>
                      <AssignmentOutlined
                        fontSize="small"
                        color="primary"
                        sx={{ mt: 0.2, flexShrink: 0 }}
                      />
                      <Typography
                        variant="subtitle2"
                        sx={{ flex: 1, lineHeight: 1.4 }}
                      >
                        {report.title}
                      </Typography>
                      <Chip
                        label={due.label}
                        size="small"
                        color={due.color === "default" ? undefined : due.color}
                        sx={{ flexShrink: 0 }}
                      />
                    </Box>

                    {/* 説明 */}
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2, fontSize: "0.8rem", lineHeight: 1.5 }}
                    >
                      {report.description}
                    </Typography>

                    {/* メタ情報 */}
                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                      <Chip
                        label={report.category}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          color: "text.disabled",
                        }}
                      >
                        <CalendarTodayOutlined sx={{ fontSize: 11 }} />
                        <Typography variant="caption">
                          {report.createdAt.toLocaleDateString("ja-JP")}
                        </Typography>
                      </Box>
                    </Box>

                    {/* フッター */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderTop: "1px solid",
                        borderColor: "divider",
                        pt: 1.5,
                      }}
                    >
                      <Typography variant="caption" color="text.disabled">
                        質問数: {report.questions.length}問
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          color: "primary.main",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                        }}
                      >
                        回答する <ArrowForwardOutlined fontSize="inherit" />
                      </Box>
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            );
          })}
        </Box>
      )}
    </Box>
  );
}
