import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import KnowledgeBasePage from "./pages/KnowledgeBasePage";
import PlaceholderPage from "./pages/PlaceholderPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<KnowledgeBasePage />} />
          <Route path="agents" element={<PlaceholderPage title="Agents" />} />
          <Route path="ai-models" element={<PlaceholderPage title="AI Models" />} />
          <Route path="library" element={<PlaceholderPage title="Library" />} />
          <Route path="published" element={<PlaceholderPage title="Published" />} />
          <Route path="machines" element={<PlaceholderPage title="Machines" />} />
          <Route path="queues" element={<PlaceholderPage title="Queues" />} />
          <Route path="triggers" element={<PlaceholderPage title="Triggers" />} />
          <Route path="jobs" element={<PlaceholderPage title="Jobs" />} />
          <Route path="executions" element={<PlaceholderPage title="Executions" />} />
          <Route path="vault" element={<PlaceholderPage title="Vault" />} />
          <Route path="key-store" element={<PlaceholderPage title="Key Store" />} />
          <Route path="tenant" element={<PlaceholderPage title="Tenant" />} />
          <Route path="integrations" element={<PlaceholderPage title="Integrations" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
