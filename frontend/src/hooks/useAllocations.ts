"use client";

import { useStudent } from "@/hooks/useStudent";
import { mockAllocations } from "@/data/allocations";

export function useAllocations() {
  const { allocations, activeAllocation } = useStudent();
  return { allocations, activeAllocation };
}

export function useAllAlllocations() {
  return mockAllocations;
}
