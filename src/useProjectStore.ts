import { create } from "zustand";
import { Project } from "./types/project";

interface ProjectState {
  searchQuery: string;
  selectedProject: Project | null;
  orderBy: "title" | "incidents" | "RFI" | "task";
  view: "list" | "grid" | "map";
  isSummaryOpen: boolean;
  pagination: {
    currentPage: number;
    pageSize: number;
  };
  setSearchQuery: (query: string) => void;
  setOrderBy: (criteria: "title" | "incidents" | "RFI" | "task") => void;
  setView: (view: "list" | "grid" | "map") => void;
  setSelectedProject: (project: Project | null) => void;
  toggleSummary: () => void;
  setCurrentPage: (page: number) => void;
  setPageSize: (size: number) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  searchQuery: "",
  selectedProject: null,
  orderBy: "title",
  view: "list",
  isSummaryOpen: false,
  pagination: {
    currentPage: 1,
    pageSize: 10,
  },
  setSearchQuery: (query) =>
    set((state) => ({
      searchQuery: query,
      pagination: { ...state.pagination, currentPage: 1 },
    })),
  setOrderBy: (criteria) => set({ orderBy: criteria }),
  setView: (view) => set({ view }),
  setSelectedProject: (project: Project | null) =>
    set({ selectedProject: project }),
  toggleSummary: () =>
    set((state) => ({ isSummaryOpen: !state.isSummaryOpen })),
  setCurrentPage: (page: number) =>
    set((state) => ({
      pagination: {
        ...state.pagination,
        currentPage: page,
      },
    })),
  setPageSize: (size: number) =>
    set((state) => ({
      pagination: {
        ...state.pagination,
        pageSize: size,
      },
    })),
}));
