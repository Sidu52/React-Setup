export const sidebarConfig = {
  dashboard: [
    { label: "Overview", path: "/dashboard" },
  ],
  videos: [
    {
      label: "Manage Videos",
      path: "/videos",
      children: [
        { label: "Upload Video", path: "/videos/upload" },
        { label: "Video Library", path: "/videos/library" }
      ]
    }
  ],
  analytics: [
    { label: "Charts", path: "/analytics/charts" },
    { label: "Reports", path: "/analytics/reports" }
  ]
};
