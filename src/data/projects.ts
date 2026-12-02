import type { LocalizedText } from "../i18n/language";

export type ProjectFeature = {
  title: LocalizedText;
  detail: LocalizedText;
};

export type Project = {
  slug: string;
  name: string;
  tagline: LocalizedText;
  overview: LocalizedText;
  role: LocalizedText;
  repo: string;
  demo: string;
  features: ProjectFeature[];
  stack: string[];
  preview: "sentinelops" | "taskflow";
};

export const projects: Project[] = [
  {
    slug: "sentinelops",
    name: "SentinelOps",
    tagline: {
      en: "Fleet Management Dashboard",
      vi: "Bảng điều khiển quản lý đội thiết bị",
    },
    overview: {
      en: "SentinelOps is an IoT fleet management dashboard designed to monitor and manage connected devices across multiple sites.",
      vi: "SentinelOps là bảng điều khiển quản lý đội thiết bị IoT dùng để giám sát và quản lý các thiết bị kết nối tại nhiều khu vực.",
    },
    role: {
      en: "Solo Developer",
      vi: "Lập trình viên độc lập",
    },
    repo: "https://github.com/NguyenVanQuocLam/SentinelOps-Fleet-Management",
    demo: "https://sentinelops-fleet-management.qlam162004.workers.dev/",
    features: [
      {
        title: {
          en: "Fleet overview",
          vi: "Tổng quan đội thiết bị",
        },
        detail: {
          en: "Device status, KPIs, telemetry charts and recent alerts.",
          vi: "Trạng thái thiết bị, KPI, biểu đồ telemetry và cảnh báo gần đây.",
        },
      },
      {
        title: {
          en: "Sites management",
          vi: "Quản lý khu vực",
        },
        detail: {
          en: "Hierarchical navigation, search, filtering and CRUD.",
          vi: "Điều hướng phân cấp, tìm kiếm, lọc và thao tác CRUD.",
        },
      },
      {
        title: {
          en: "Devices management",
          vi: "Quản lý thiết bị",
        },
        detail: {
          en: "Health, battery levels, signal strength and firmware.",
          vi: "Tình trạng hoạt động, mức pin, cường độ tín hiệu và phiên bản firmware.",
        },
      },
      {
        title: {
          en: "Telemetry explorer",
          vi: "Khám phá dữ liệu telemetry",
        },
        detail: {
          en: "Explore telemetry data collected from connected devices.",
          vi: "Xem và khám phá dữ liệu telemetry thu thập từ các thiết bị kết nối.",
        },
      },
      {
        title: {
          en: "Real-time monitoring",
          vi: "Giám sát thời gian thực",
        },
        detail: {
          en: "Live events delivered through WebSocket connections.",
          vi: "Sự kiện trực tiếp được gửi qua kết nối WebSocket.",
        },
      },
      {
        title: {
          en: "Alerts & incidents",
          vi: "Cảnh báo & sự cố",
        },
        detail: {
          en: "Monitor severity levels and manage incident workflows.",
          vi: "Theo dõi mức độ nghiêm trọng và quản lý quy trình xử lý sự cố.",
        },
      },
      {
        title: {
          en: "Device commands",
          vi: "Lệnh thiết bị",
        },
        detail: {
          en: "Dispatch commands and track execution history.",
          vi: "Gửi lệnh và theo dõi lịch sử thực thi.",
        },
      },
      {
        title: {
          en: "Authentication & RBAC",
          vi: "Xác thực & RBAC",
        },
        detail: {
          en: "Admin, Operator and Viewer permission levels.",
          vi: "Các cấp quyền Admin, Operator và Viewer.",
        },
      },
      {
        title: {
          en: "Responsive interface",
          vi: "Giao diện đáp ứng",
        },
        detail: {
          en: "Layouts for mobile, tablet and desktop screens.",
          vi: "Bố cục phù hợp cho màn hình điện thoại, máy tính bảng và máy tính.",
        },
      },
    ],
    stack: [],
    preview: "sentinelops",
  },
  {
    slug: "taskflow",
    name: "TaskFlow",
    tagline: {
      en: "Personal Task Management",
      vi: "Quản lý công việc cá nhân",
    },
    overview: {
      en: "TaskFlow is a personal task management application designed to help users organize and manage their tasks.",
      vi: "TaskFlow là ứng dụng quản lý công việc cá nhân giúp người dùng tổ chức và quản lý công việc của mình.",
    },
    role: {
      en: "Solo Developer",
      vi: "Lập trình viên độc lập",
    },
    repo: "https://github.com/NguyenVanQuocLam/taskflow",
    demo: "https://taskflow-peach-ten.vercel.app/",
    features: [
      {
        title: {
          en: "Task management",
          vi: "Quản lý công việc",
        },
        detail: {
          en: "Create, view, update and delete tasks.",
          vi: "Tạo, xem, cập nhật và xóa công việc.",
        },
      },
      {
        title: {
          en: "Filtering & search",
          vi: "Lọc & tìm kiếm",
        },
        detail: {
          en: "Filter by status, priority, project and due date.",
          vi: "Lọc theo trạng thái, mức độ ưu tiên, dự án và hạn hoàn thành.",
        },
      },
      {
        title: {
          en: "Task statistics",
          vi: "Thống kê công việc",
        },
        detail: {
          en: "Task statistics and summary overviews.",
          vi: "Thống kê công việc và tổng quan tóm tắt.",
        },
      },
      {
        title: {
          en: "Category management",
          vi: "Quản lý danh mục",
        },
        detail: {
          en: "Create and manage task categories.",
          vi: "Tạo và quản lý các danh mục công việc.",
        },
      },
      {
        title: {
          en: "Workspace settings",
          vi: "Cài đặt không gian làm việc",
        },
        detail: {
          en: "Manage user profile and workspace preferences.",
          vi: "Quản lý hồ sơ người dùng và tùy chọn không gian làm việc.",
        },
      },
      {
        title: {
          en: "Authentication",
          vi: "Xác thực",
        },
        detail: {
          en: "Register, log in and log out.",
          vi: "Đăng ký, đăng nhập và đăng xuất.",
        },
      },
      {
        title: {
          en: "Database integration",
          vi: "Tích hợp cơ sở dữ liệu",
        },
        detail: {
          en: "Persist application data.",
          vi: "Lưu trữ dữ liệu ứng dụng.",
        },
      },
    ],
    stack: [],
    preview: "taskflow",
  },
];
