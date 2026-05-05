import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const normalizeBaseUrl = (value?: string) => {
  const cleaned = value?.trim().replace(/^["']|["']$/g, "");

  if (!cleaned) {
    throw new Error(
      "EXPO_PUBLIC_API_URL is not defined. Set it in .env, for example EXPO_PUBLIC_API_URL=http://192.168.1.38:4000/api"
    );
  }

  return cleaned.endsWith("/") ? cleaned : `${cleaned}/`;
};

const joinUrl = (baseUrl?: string, path?: string) => {
  const base = (baseUrl ?? "").replace(/\/+$/, "");
  const resource = (path ?? "").replace(/^\/+/, "");

  return resource ? `${base}/${resource}` : base;
};



const BASE_URL = normalizeBaseUrl(process.env.EXPO_PUBLIC_API_URL);

const instance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const getToken = async () => {
  // Replace this stub with your real token source.
  const token = "YOUR_TOKEN_HERE";
  return token;
};

instance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      console.log("REQUEST", joinUrl(config.baseURL, config.url));
    } catch (requestError) {
      console.log("REQUEST ERROR", requestError);
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

instance.interceptors.response.use(
  (response) => {
    console.log("RESPONSE", response.status, joinUrl(response.config.baseURL, response.config.url));
    return response;
  },
  async (error: AxiosError) => {
    const status = error.response?.status;
    const requestUrl = joinUrl(error.config?.baseURL, error.config?.url);

    console.log("AXIOS ERROR", error.message);
    console.log("STATUS", status ?? "NO_RESPONSE");
    console.log("FAILED URL", requestUrl);

    if (status === 401) {
      console.log("Unauthorized - handle logout or token refresh here.");
    }

    if (status === 500) {
      console.log("Server error returned by API.");
    }

    if (!error.response) {
      console.log("NETWORK ERROR", error);
    }

    return Promise.reject(error);
  }
);

export default instance;
