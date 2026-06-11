import {
  Box,
  Typography,
  Paper,
  Chip,
  Breadcrumbs,
  Link,
} from "@mui/material";
import {
  ArrowBackOutlined,
  CheckCircleOutlined,
  AccessTimeOutlined,
  AssignmentOutlined,
  TextFieldsOutlined,
  CalendarTodayOutlined,
  RadioButtonCheckedOutlined,
} from "@mui/icons-material";
import type { Answer } from "../types";

const questionTypeLabel = {
  text: "テキスト",
  date: "日付",
  select: "選択",
};

const questionTypeIcon = {
  text: <TextFieldsOutlined fontSize="small" />,
  date: <CalendarTodayOutlined fontSize="small" />,
  select: <RadioButtonCheckedOutlined fontSize="small" />,
};

interface ResultDetailProps {
  answer: Answer;
  onBack: () => void;
}

export function ResultDetail({ answer, onBack }: ResultDetailProps) {
  return (
    <Box sx={{ flex: 1, p: 4, overflowY: "auto", maxWidth: 720 }}>
      {/* パンくず */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          component="button"
          underline="hover"
          color="text.secondary"
          variant="body2"
          onClick={onBack}
          sx={{ display: "flex", alignItems: "center", gap: 0.5, cursor: "pointer" }}
        >
          <ArrowBackOutlined fontSize="inherit" />
          回答結果一覧
        </Link>
        <Typography variant="body2" color="text.primary" noWrap sx={{ maxWidth: 300 }}>
          {answer.reportTitle}
        </Typography>
      </Breadcrumbs>

      {/* ヘッダーカード */}
      <Paper
        sx={{
          p: 3,
          mb: 3.5,
          backgroundColor: "success.light",
          border: "1px solid",
          borderColor: "success.main",
          display: "flex",
          gap: 2,
        }}
      >
        <CheckCircleOutlined
          color="success"
          sx={{ fontSize: 28, flexShrink: 0, mt: 0.3 }}
        />
        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>
            {answer.reportTitle}
          </Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <Chip
              label={answer.reportCategory}
              size="small"
              variant="outlined"
              color="success"
            />
            <Chip label="回答済" size="small" color="success" />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                color: "text.secondary",
              }}
            >
              <AccessTimeOutlined sx={{ fontSize: 14 }} />
              <Typography variant="caption">
                回答日時:{" "}
                {answer.answeredAt.toLocaleDateString("ja-JP")}{" "}
                {answer.answeredAt.toLocaleTimeString("ja-JP", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* 回答内容 */}
      <Box sx={{ mb: 1.5 }}>
        <Typography
          variant="caption"
          sx={{
            fontWeight: 700,
            color: "text.secondary",
            letterSpacing: 0.5,
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          <AssignmentOutlined fontSize="inherit" />
          回答内容（{answer.answers.length}問）
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {answer.answers.map((item, idx) => (
          <Paper
            key={item.questionId}
            sx={{ overflow: "hidden", border: "1px solid", borderColor: "divider" }}
          >
            {/* 質問ヘッダー */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                px: 2.5,
                py: 1.5,
                backgroundColor: "grey.50",
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box sx={{ color: "primary.main", display: "flex", alignItems: "center" }}>
                {questionTypeIcon[item.questionType]}
              </Box>
              <Typography
                variant="caption"
                sx={{ fontWeight: 700, color: "primary.main" }}
              >
                Q{idx + 1}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, flex: 1 }}>
                {item.questionText}
              </Typography>
              <Chip
                label={questionTypeLabel[item.questionType]}
                size="small"
                variant="outlined"
                sx={{ fontSize: "0.68rem" }}
              />
            </Box>

            {/* 回答内容 */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                px: 2.5,
                py: 2,
              }}
            >
              <CheckCircleOutlined color="success" fontSize="small" />
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {item.answer}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
