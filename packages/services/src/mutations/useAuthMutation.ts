import { loginUser } from "@/api";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";

export const useLoginMutation = (
  options: UseMutationOptions<any, AxiosError, any>
) =>
  useMutation({
    mutationFn: loginUser,
    ...options,
  });
