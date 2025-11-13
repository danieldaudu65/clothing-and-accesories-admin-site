// utils/apiRequest.ts
import { toast } from "react-hot-toast";

const API_URL = "http://localhost:4000"; // ✅ base URL only
interface ApiOptions {
  method?: string;
  body?: any;
  token?: string | null;
  showSuccess?: boolean;
  showLoading?: boolean; // ✅ new
}

export const apiRequest = async (
  endpoint: string,
  { method = "GET", body, token, showSuccess = false, showLoading = true }: ApiOptions = {}
) => {
  const toastId = showLoading ? toast.loading("Please wait...") : null;

  try {
    const authToken = token || localStorage.getItem("auth-token");

    const response = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(authToken && { Authorization: `Bearer ${authToken}` }),
      },
      ...(body && { body: JSON.stringify(body) }),
    });

    const data = await response.json();
    if (toastId) toast.dismiss(toastId);

    if (!response.ok) return { success: false, data };
    return { success: true, data };
  } catch (error) {
    if (toastId) toast.dismiss(toastId);
    console.error("API Error:", error);
    return { success: false, data: null };
  }
};
