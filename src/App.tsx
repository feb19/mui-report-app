import { useState } from "react";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import { theme } from "./theme";
import { Navigation } from "./components/Navigation";
import { Dashboard } from "./components/Dashboard";
import { ReportList } from "./components/ReportList";
import { AnswerForm } from "./components/AnswerForm";
import { ResultList } from "./components/ResultList";
import { ResultDetail } from "./components/ResultDetail";
import { initialReports, initialAnswers } from "./data/mockData";
import type { Report, Answer, AnswerItem, ViewType } from "./types";

function App() {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [answers, setAnswers] = useState<Answer[]>(initialAnswers);
  const [currentView, setCurrentView] = useState<ViewType>("dashboard");
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);

  const pendingReports = reports.filter((r) => r.status === "pending");

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    setSelectedReportId(null);
    setSelectedAnswerId(null);
  };

  const handleSelectReport = (reportId: string) => {
    setSelectedReportId(reportId);
    setCurrentView("answer");
  };

  const handleSubmitAnswer = (reportId: string, answerItems: AnswerItem[]) => {
    const report = reports.find((r) => r.id === reportId);
    if (!report) return;

    const newAnswer: Answer = {
      id: `a${Date.now()}`,
      reportId,
      reportTitle: report.title,
      reportCategory: report.category,
      answeredAt: new Date(),
      answers: answerItems,
    };

    setAnswers((prev) => [newAnswer, ...prev]);
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: "answered" } : r))
    );

    setTimeout(() => {
      setCurrentView("results");
      setSelectedAnswerId(newAnswer.id);
      setSelectedReportId(null);
    }, 1600);
  };

  const handleSelectAnswer = (answerId: string) => {
    setSelectedAnswerId(answerId);
    setCurrentView("resultDetail");
  };

  const selectedReport = selectedReportId
    ? reports.find((r) => r.id === selectedReportId)
    : null;

  const selectedAnswer = selectedAnswerId
    ? answers.find((a) => a.id === selectedAnswerId)
    : null;

  const renderMain = () => {
    switch (currentView) {
      case "dashboard":
        return (
          <Dashboard
            reports={pendingReports}
            answers={answers}
            onNavigate={handleNavigate}
          />
        );
      case "reports":
        return (
          <ReportList
            reports={pendingReports}
            onSelectReport={handleSelectReport}
          />
        );
      case "answer":
        return selectedReport ? (
          <AnswerForm
            report={selectedReport}
            onSubmit={(items) => handleSubmitAnswer(selectedReport.id, items)}
            onBack={() => handleNavigate("reports")}
          />
        ) : null;
      case "results":
        return (
          <ResultList
            answers={answers}
            onSelectAnswer={handleSelectAnswer}
          />
        );
      case "resultDetail":
        return selectedAnswer ? (
          <ResultDetail
            answer={selectedAnswer}
            onBack={() => {
              setCurrentView("results");
              setSelectedAnswerId(null);
            }}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", height: "100vh", overflow: "hidden", backgroundColor: "background.default" }}>
        <Navigation
          currentView={currentView}
          pendingCount={pendingReports.length}
          onNavigate={handleNavigate}
        />
        <Box
          component="main"
          sx={{ flex: 1, overflow: "hidden", display: "flex" }}
        >
          {renderMain()}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
