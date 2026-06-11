import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  TextField,
  InputAdornment,
} from "@mui/material";
import {
  CheckCircleOutlined,
  SearchOutlined,
  AccessTimeOutlined,
  ArrowForwardOutlined,
} from "@mui/icons-material";
import { useState } from "react";
import type { Answer } from "../types";

interface ResultListProps {
  answers: Answer[];
  onSelectAnswer: (answerId: string) => void;
}

export function ResultList({ answers, onSelectAnswer }: ResultListProps) {
  const [search, setSearch] = useState("");

  const filtered = [...answers]
    .filter(
      (a) =>
        !search ||
        a.reportTitle.includes(search) ||
        a.reportCategory.includes(search)
    )
    .sort((a, b) => b.answeredAt.getTime() - a.answeredAt.getTime());

  return (
    <Box sx={{ flex: 1, p: 4, overflowY: "auto" }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          回答結果一覧
        </Typography>
        <Typography variant="body2" color="text.secondary">
          これまでに回答されたレポートの一覧です。行をクリックして詳細を確認できます。
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: 2, mb: 2.5 }}>
        <TextField
          size="small"
          placeholder="回答を検索..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1, maxWidth: 320 }}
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
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ mb: 1.5, display: "block" }}>
        {filtered.length} 件の回答
      </Typography>

      {filtered.length === 0 ? (
        <Paper
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 8,
            gap: 1.5,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <CheckCircleOutlined sx={{ fontSize: 48, color: "text.disabled" }} />
          <Typography variant="body1" sx={{ color: "text.secondary", fontWeight: 500 }}>
            {search ? "該当する回答が見つかりません" : "まだ回答はありません"}
          </Typography>
          <Typography variant="body2" color="text.disabled">
            {search
              ? "検索条件を変更してみてください"
              : "レポートに回答すると、ここに表示されます"}
          </Typography>
        </Paper>
      ) : (
        <TableContainer
          component={Paper}
          sx={{ border: "1px solid", borderColor: "divider" }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>レポート名</TableCell>
                <TableCell>カテゴリ</TableCell>
                <TableCell>回答日時</TableCell>
                <TableCell>質問数</TableCell>
                <TableCell align="right"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((answer) => (
                <TableRow
                  key={answer.id}
                  hover
                  onClick={() => onSelectAnswer(answer.id)}
                  sx={{ cursor: "pointer" }}
                >
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CheckCircleOutlined
                        fontSize="small"
                        color="success"
                      />
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {answer.reportTitle}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={answer.reportCategory}
                      size="small"
                      variant="outlined"
                      color="primary"
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "text.secondary" }}>
                      <AccessTimeOutlined sx={{ fontSize: 14 }} />
                      <Typography variant="body2">
                        {answer.answeredAt.toLocaleDateString("ja-JP")}{" "}
                        {answer.answeredAt.toLocaleTimeString("ja-JP", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={`${answer.answers.length}問`}
                      size="small"
                      sx={{ backgroundColor: "grey.100" }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <ArrowForwardOutlined
                      fontSize="small"
                      color="primary"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
