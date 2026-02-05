import { getErrorMessage } from "@/features/auth/error";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { uploadProductImage } from "./api";

export function useAdminUploadImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: FormData) => uploadProductImage(data),
    onSuccess: (data) => {
      toast.success(data.message || "Image uploaded successfully");
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      queryClient.invalidateQueries({ queryKey: ['admin-product'] });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    }
  });
}