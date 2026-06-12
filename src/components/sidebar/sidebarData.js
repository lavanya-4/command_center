import {
  LayoutDashboard,
  Camera,
  Building2,
  Hammer,
  Stethoscope,
  AlertTriangle,
  FileText,
  FolderOpen,
  BarChart3,
  CalendarDays,
  ClipboardList,
  Hospital,
  Users,
  Compass,
} from "lucide-react";

const sidebarData = [
  {
    title: "Dashboard",
    items: [
      {
        name: "Portfolio Overview",
        icon: LayoutDashboard,
        iconColor: "icon-teal",
        path: "/portfolio-overview",
      },
      {
        name: "Camera Module",
        icon: Camera,
        iconColor: "icon-red",
        path: "/camera-module",
      },
    ],
  },

  {
    title: "Module Access",
    items: [
      {
        name: "Occupier RE",
        icon: Building2,
        iconColor: "icon-blue",
        badge: 3,
        path: "/occupier-re",
      },
      {
        name: "Ingenious.Build",
        icon: Hammer,
        iconColor: "icon-amber",
        badge: 5,
        path: "/ingenious-build",
      },
      {
        name: "Med Equipment",
        icon: Stethoscope,
        iconColor: "icon-purple",
        badge: 2,
        path: "/med-equipment",
      },
      {
        name: "Tripwire",
        icon: AlertTriangle,
        iconColor: "icon-warning",
        badge: "!",
        path: "/tripwire",
      },
      {
        name: "PO's",
        icon: FileText,
        iconColor: "icon-green",
        badge: 14,
        path: "/purchase-orders",
      },
      {
        name: "RED Dept",
        icon: FolderOpen,
        iconColor: "icon-red",
        badge: 3,
        path: "/red-dept",
      },
      {
        name: "Camera / Docs",
        icon: Camera,
        iconColor: "icon-red",
        badge: 8,
        path: "/camera-docs",
      },
      {
        name: "HSP Partner Portal",
        icon: Hospital,
        iconColor: "icon-blue",
        path: "/hsp-partner-portal",
      },
    ],
  },

  {
    title: "Analytics",
    items: [
      {
        name: "Budget Tracking",
        icon: BarChart3,
        iconColor: "icon-green",
        path: "/budget-tracking",
      },
      {
        name: "Schedule Overview",
        icon: CalendarDays,
        iconColor: "icon-amber",
        path: "/schedule-overview",
      },
      {
        name: "Executive Reports",
        icon: ClipboardList,
        iconColor: "icon-teal",
        path: "/executive-reports",
      },
      {
        name: "HSP Reports",
        icon: Hospital,
        iconColor: "icon-blue",
        path: "/hsp-reports",
      },
      {
        name: "Team Reports",
        icon: Users,
        iconColor: "icon-purple",
        path: "/team-reports",
      },
      {
        name: "Strategy Reports",
        icon: Compass,
        iconColor: "icon-red",
        path: "/strategy-reports",
      },
    ],
  },
];

export default sidebarData;