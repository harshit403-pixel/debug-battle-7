export const getApiErrorMessage = (
  error: unknown,
  fallback = "Something went wrong"
): string => {
  if (!error || typeof error !== "object") return fallback;

  const candidate = error as {
    response?: { data?: { message?: string } };
    body?: { message?: string };
    message?: string;
  };

  return (
    candidate.response?.data?.message ??
    candidate.body?.message ??
    candidate.message ??
    fallback
  );
};
