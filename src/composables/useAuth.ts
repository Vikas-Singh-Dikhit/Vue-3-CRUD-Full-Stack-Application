import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { authAPI } from "../services/api";

const token = ref(localStorage.getItem("auth_token") || "");
const user = ref(JSON.parse(localStorage.getItem("auth_user") || "null"));
const isLoading = ref(false);
const error = ref("");

export const useAuth = () => {
  const router = useRouter();

  const isAuthenticated = computed(() => !!token.value);

  const setToken = (newToken: string) => {
    token.value = newToken;
    localStorage.setItem("auth_token", newToken);
  };

  const setUser = (userData: any) => {
    user.value = userData;
    localStorage.setItem("auth_user", JSON.stringify(userData));
  };

  const login = async (email: string, password: string) => {
    isLoading.value = true;
    error.value = "";
    try {
      const response = await authAPI.login(email, password);
      setToken(response.data.token);
      setUser(response.data.user);
      router.push("/users");
    } catch (err: any) {
      error.value = err.response?.data?.message || "Login failed";
    } finally {
      isLoading.value = false;
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    isLoading.value = true;
    error.value = "";
    try {
      await authAPI.register(name, email, password);
      router.push("/login");
    } catch (err: any) {
      error.value = err.response?.data?.message || "Signup failed";
    } finally {
      isLoading.value = false;
    }
  };

  const logout = () => {
    token.value = "";
    user.value = null;
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    router.push("/login");
  };

  return {
    token: computed(() => token.value),
    user: computed(() => user.value),
    isAuthenticated,
    isLoading,
    error: computed(() => error.value),
    login,
    signup,
    logout,
    setError: (msg: string) => {
      error.value = msg;
    },
  };
};
