import { api } from "@/lib/api";

export type UploadResponse = {
  message: string;
  filename: string;
  total_lines: number;
  parsed_lines: number;
  failed_lines: number;
};

export type IpCount = { ip: string; count: number };
export type PathCount = { path: string; count: number };
export type StatusCodes = Record<string, number>;

export const logService = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post<UploadResponse>("/logs/upload", formData);
  },

  getTopIps: () => api.get<IpCount[]>("/stats/top-ips"),
  getStatusCodes: () => api.get<StatusCodes>("/stats/status-codes"),
  getTopPaths: () => api.get<PathCount[]>("/stats/top-paths"),
};
