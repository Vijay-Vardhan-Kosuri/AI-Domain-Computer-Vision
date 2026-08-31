import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { DatasetsPage } from "@/features/datasets/DatasetsPage";
import { ModelsPage } from "@/features/models/ModelsPage";
import { AnnotationsPage } from "@/features/annotations/AnnotationsPage";
import { TrainingPage } from "@/features/training/TrainingPage";
import { InferencePage } from "@/features/inference/InferencePage";
import { DetectionsPage } from "@/features/detections/DetectionsPage";
import { SettingsPage } from "@/features/settings/SettingsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="datasets" element={<DatasetsPage />} />
        <Route path="models" element={<ModelsPage />} />
        <Route path="annotations" element={<AnnotationsPage />} />
        <Route path="training" element={<TrainingPage />} />
        <Route path="inference" element={<InferencePage />} />
        <Route path="detections" element={<DetectionsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
