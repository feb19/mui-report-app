import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  FormHelperText,
  Chip,
  Breadcrumbs,
  Link,
} from "@mui/material";
import {
  ArrowBackOutlined,
  CheckCircleOutlined,
  AssignmentOutlined,
  CalendarTodayOutlined,
} from "@mui/icons-material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import type { Dayjs } from "dayjs";
import "dayjs/locale/ja";
import { useState } from "react";
import type { Report, AnswerItem } from "../types";

interface AnswerFormProps {
  report: Report;
  onSubmit: (answers: AnswerItem[]) => void;
  onBack: () => void;
}

export function AnswerForm({ report, onSubmit, onBack }: AnswerFormProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [dateValues, setDateValues] = useState<Record<string, Dayjs | null>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleTextChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (errors[questionId]) {
      setErrors((prev) => { const n = { ...prev }; delete n[questionId]; return n; });
    }
  };

  const handleDateChange = (questionId: string, value: Dayjs | null) => {
    setDateValues((prev) => ({ ...prev, [questionId]: value }));
    if (value) {
      setAnswers((prev) => ({ ...prev, [questionId]: value.locale("ja").format("YYYY年MM月DD日") }));
    }
    if (errors[questionId]) {
      setErrors((prev) => { const n = { ...prev }; delete n[questionId]; return n; });
    }
  };

  const handleSelectChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (errors[questionId]) {
      setErrors((prev) => { const n = { ...prev }; delete n[questionId]; return n; });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    for (const q of report.questions) {
      if (!answers[q.id] || answers[q.id].trim() === "") {
        newErrors[q.id] = "この質問への回答は必須です";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const items: AnswerItem[] = report.questions.map((q) => ({
      questionId: q.id,
      questionText: q.text,
      questionType: q.type,
      answer:
        q.type === "select"
          ? q.options?.find((o) => o.value === answers[q.id])?.label ?? answers[q.id]
          : answers[q.id],
    }));
    setSubmitted(true);
    setTimeout(() => onSubmit(items), 1500);
  };

  const getDaysLeft = (d: Date) =>
    Math.ceil((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const daysLeft = getDaysLeft(report.dueDate);

  if (submitted) {
    return (
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          p: 4,
        }}
      >
        <CheckCircleOutlined sx={{ fontSize: 72, color: "success.main" }} />
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          回答を送信しました
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          ご協力ありがとうございます。結果は回答結果一覧から確認できます。
        </Typography>
      </Box>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ja">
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
            レポート一覧
          </Link>
          <Typography variant="body2" color="text.primary">
            {report.title}
          </Typography>
        </Breadcrumbs>

        {/* レポートヘッダー */}
        <Paper
          sx={{
            p: 3,
            mb: 3.5,
            backgroundColor: "primary.light",
            border: "1px solid",
            borderColor: "primary.main",
            display: "flex",
            gap: 2,
          }}
        >
          <AssignmentOutlined
            color="primary"
            sx={{ fontSize: 28, flexShrink: 0, mt: 0.3 }}
          />
          <Box>
            <Typography variant="h6" sx={{ mb: 0.75 }}>
              {report.title}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
              {report.description}
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Chip label={report.category} size="small" variant="outlined" color="primary" />
              <Chip
                label={daysLeft < 0 ? "期限切れ" : daysLeft === 0 ? "本日期限" : `あと${daysLeft}日`}
                size="small"
                color={daysLeft <= 1 ? "error" : daysLeft <= 3 ? "warning" : "primary"}
              />
              <Chip
                icon={<CalendarTodayOutlined sx={{ fontSize: "0.8rem !important" }} />}
                label={`${report.questions.length}問`}
                size="small"
                variant="outlined"
              />
            </Box>
          </Box>
        </Paper>

        {/* 質問リスト */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4 }}>
          {report.questions.map((q, idx) => (
            <Paper
              key={q.id}
              sx={{ p: 3, border: "1px solid", borderColor: errors[q.id] ? "error.main" : "divider" }}
            >
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  color: "primary.main",
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                  display: "block",
                  mb: 0.75,
                }}
              >
                質問 {idx + 1} / {report.questions.length}
              </Typography>
              <Typography variant="subtitle2" sx={{ fontSize: "0.95rem", mb: 2 }}>
                {q.text}
                <Box component="span" sx={{ color: "error.main", ml: 0.5 }}>
                  *
                </Box>
              </Typography>

              {q.type === "text" && (
                <TextField
                  fullWidth
                  placeholder="回答を入力してください"
                  value={answers[q.id] || ""}
                  onChange={(e) => handleTextChange(q.id, e.target.value)}
                  error={!!errors[q.id]}
                  helperText={errors[q.id]}
                  size="small"
                />
              )}

              {q.type === "date" && (
                <FormControl error={!!errors[q.id]} fullWidth>
                  <DatePicker
                    label="日付を選択"
                    value={dateValues[q.id] ?? null}
                    onChange={(val) => handleDateChange(q.id, val)}
                    slotProps={{
                      textField: {
                        size: "small",
                        fullWidth: true,
                        error: !!errors[q.id],
                        helperText: errors[q.id],
                      },
                    }}
                  />
                </FormControl>
              )}

              {q.type === "select" && q.options && (
                <FormControl error={!!errors[q.id]} component="fieldset">
                  <RadioGroup
                    value={answers[q.id] || ""}
                    onChange={(e) => handleSelectChange(q.id, e.target.value)}
                  >
                    {q.options.map((opt) => (
                      <FormControlLabel
                        key={opt.value}
                        value={opt.value}
                        control={<Radio size="small" />}
                        label={<Typography variant="body2">{opt.label}</Typography>}
                      />
                    ))}
                  </RadioGroup>
                  {errors[q.id] && (
                    <FormHelperText>{errors[q.id]}</FormHelperText>
                  )}
                </FormControl>
              )}
            </Paper>
          ))}
        </Box>

        {/* アクションバー */}
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<CheckCircleOutlined />}
            onClick={handleSubmit}
          >
            回答を送信する
          </Button>
          <Button variant="outlined" size="large" color="inherit" onClick={onBack}>
            キャンセル
          </Button>
        </Box>
      </Box>
    </LocalizationProvider>
  );
}
