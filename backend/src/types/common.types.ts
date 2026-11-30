export type UserRole = "student" | "company" | "admin";

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginationMeta extends PaginationParams {
  total: number;
  totalPages: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
}

export interface ScoreBreakdown {
  skillMatch: number;
  qualification: number;
  location: number;
  interest: number;
  experience: number;
}

export interface AllocationRunSummary {
  allocationCycle: string;
  allocated: number;
  waitlisted: number;
  notAllocated: number;
}
