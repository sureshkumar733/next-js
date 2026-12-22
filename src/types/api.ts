export interface ApiResponse<TData> {
  success: boolean;
  message: string;
  data: TData;
}

export interface ApiError {
  status: number;
  message: string;
  errors: Record<string, string[]>;
}
