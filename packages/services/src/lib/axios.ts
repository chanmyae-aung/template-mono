import axios from "axios";

const apiClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_BASE_URL}${process.env.NEXT_PUBLIC_BASE_API_VERSION}`,
});

apiClient.interceptors.request.use(async (config) => {
  const token = "1234"; //TODO: get token from localStorage or cookies
  config.headers["x-custom-timezone"] =
    Intl.DateTimeFormat().resolvedOptions().timeZone;
  config.headers["x-custom-lang"] = "en";
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
