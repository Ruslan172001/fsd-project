import { create } from "zustand";
interface CreateProjectStore {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}
export const useCreateProjectStore = create<CreateProjectStore>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
