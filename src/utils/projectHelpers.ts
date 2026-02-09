import { Incident, Project } from "../types/project";

export const countItems = (
  items: Incident[],
  type: "incidents" | "RFI" | "task" | "total",
) => {
  if (!items) return 0;
  if (type === "total") return items.length;
  return items.filter((item) => item.item === type).length;
};

export const getPercentage = (value: number, total: number) => {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
};

export const verifyURL = (url: string) => {
  const pattern = new RegExp(
    "^(https?:\\/\\/)?" +
      "((([a-z0-9\\-]+\\.)+[a-z]{2,})|" +
      "localhost|" +
      "\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}|" +
      "\\[?[a-f0-9:\\.]+\\]?)" +
      "(\\:\\d+)?(\\/[^\\s]*)?$",
    "i",
  );
  return pattern.test(url);
};

export const formatDateWithMonthName = (dateString: string) => {
  const date = new Date(dateString);
  return date
    .toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .replace(".", ""); 
};

export const formatDateNumeric = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const BADGE_CONFIG: Record<string, { bg: string; text: string }> = {
  small: { bg: "var(--plan-small-bg)", text: "var(--text-light)" },
  advanced: { bg: "var(--plan-advanced-bg)", text: "var(--text-light)" },
  big: { bg: "var(--plan-big-bg)", text: "var(--text-main)" },
  active: { bg: "var(--status-active-bg)", text: "var(--status-active-text)" },
  inactive: {
    bg: "var(--status-inactive-bg)",
    text: "var(--status-inactive-text)",
  },
  pending_payment: {
    bg: "var(--status-pending-payment-bg)",
    text: "var(--status-pending-payment-text)",
  },
  suspended: {
    bg: "var(--status-suspended-bg)",
    text: "var(--status-suspended-text)",
  },
};

export const getBadgeStyle = (key: string) => {
  return BADGE_CONFIG[key] || { bg: "gray", text: "var(--text-muted)" };
};

export const formatBadgeText = (state: string) => {
  return state.replace(/_/g, " ").replace(/-/g, " ");
};

export const getInitials = (name: string, lastName: string = "") => {
  if (!name) return "";
  const firstInitial = name.charAt(0);
  const lastInitial = lastName ? lastName.charAt(0) : "";
  return (firstInitial + lastInitial).toUpperCase();
};

export const HEX_COLORS = [
  "#FDF5DA",
  "#FCEDB6",
  "#F8D974",
  "#F5C746",
  "#E5B93F",
  "#FDF5DA",
];

export const filterSummaryTable = (projects: Project[]) => {
  const filteredProjects = projects.filter((project) =>
    project.incidents.some((incident) => incident.status === "active"),
  );

  return filteredProjects.flatMap((project) => {
    return project.incidents.map((incident) => ({
      name: project.title,
      description: incident.description,
      item: incident.item,
      limitDate: incident.limitDate,
      team: project.users
        .map((user) => getInitials(user.name, user.lastName))
        .slice(0, 3),
    }));
  });
};

