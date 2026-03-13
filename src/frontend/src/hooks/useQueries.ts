import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Category, Unit, type Vegetable } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllVegetables() {
  const { actor, isFetching } = useActor();
  return useQuery<Vegetable[]>({
    queryKey: ["vegetables"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllVegetables();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetVegetablesByCategory(category: Category | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Vegetable[]>({
    queryKey: ["vegetables", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === null) return actor.getAllVegetables();
      return actor.getVegetablesByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddVegetable() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      priceInINR: bigint;
      unit: Unit;
      category: Category;
      imageEmoji: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addVegetable(
        data.name,
        data.priceInINR,
        data.unit,
        data.category,
        data.imageEmoji,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vegetables"] });
    },
  });
}

export function useUpdateVegetable() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      name: string;
      priceInINR: bigint;
      unit: Unit;
      category: Category;
      available: boolean;
      imageEmoji: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateVegetable(
        data.id,
        data.name,
        data.priceInINR,
        data.unit,
        data.category,
        data.available,
        data.imageEmoji,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vegetables"] });
    },
  });
}

export function useDeleteVegetable() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteVegetable(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vegetables"] });
    },
  });
}

export function useToggleAvailability() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.toggleAvailability(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vegetables"] });
    },
  });
}

export { Category, Unit };
export type { Vegetable };
