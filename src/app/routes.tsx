import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { OverviewScreen } from "./components/screens/OverviewScreen";
import { SegmentsScreen } from "./components/screens/SegmentsScreen";
import { SegmentDetailScreen } from "./components/screens/SegmentDetailScreen";
import { ModelsScreen } from "./components/screens/ModelsScreen";
import { TestLabScreen } from "./components/screens/TestLabScreen";
import { CampaignScreen } from "./components/screens/CampaignScreen";
import { SettingsScreen } from "./components/screens/SettingsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: OverviewScreen },
      { path: "segments", Component: SegmentsScreen },
      { path: "segments/:id", Component: SegmentDetailScreen },
      { path: "models", Component: ModelsScreen },
      { path: "test-lab", Component: TestLabScreen },
      { path: "campaigns", Component: CampaignScreen },
      { path: "settings", Component: SettingsScreen },
    ],
  },
]);
