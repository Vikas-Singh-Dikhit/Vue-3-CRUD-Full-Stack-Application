<script lang="ts">
import { defineComponent, ref } from "vue";
import { useAuth } from "../../composables/useAuth";

export default defineComponent({
  name: "LoginPage",
  setup() {
    const { login, isLoading, error, setError } = useAuth();

    const email = ref("");
    const password = ref("");
    const showPassword = ref(false);

    const handleLogin = async () => {
      if (!email.value || !password.value) {
        setError("Please fill in all fields");
        return;
      }
      await login(email.value, password.value);
    };

    return {
      email,
      password,
      showPassword,
      isLoading,
      error,
      handleLogin,
    };
  },
});
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <h2>Welcome Back 👋</h2>
      <p class="subtitle">Login to continue</p>

      <form @submit.prevent="handleLogin">
        <div v-if="error" class="error-message">{{ error }}</div>

        <div class="input-group">
          <label>Email</label>
          <input
            type="email"
            v-model="email"
            placeholder="Enter your email"
            required
            :disabled="isLoading"
          />
        </div>

        <div class="input-group">
          <label>Password</label>
          <div class="password-wrapper">
            <input
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
              placeholder="Enter your password"
              required
              :disabled="isLoading"
            />
            <span class="toggle" @click="showPassword = !showPassword">
              {{ showPassword ? "🙈" : "👁️" }}
            </span>
          </div>
        </div>

        <div class="options">
          <label>
            <input type="checkbox" :disabled="isLoading" /> Remember me
          </label>
          <a href="#" :style="{ pointerEvents: isLoading ? 'none' : 'auto' }">Forgot password?</a>
        </div>

        <button type="submit" :disabled="isLoading">
          {{ isLoading ? "Logging in..." : "Login 🚀" }}
        </button>
      </form>

      <p class="footer-text">
				<router-link to="/signup">
					Don't have an account? <span class="link">Sign up</span>
				</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  height: 98vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  font-family: Arial, sans-serif;
}

.login-card {
  width: 360px;
  padding: 30px;
  border-radius: 20px;
  backdrop-filter: blur(15px);
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  color: #fff;
}

h2 {
  margin-bottom: 5px;
}

.subtitle {
  font-size: 14px;
  margin-bottom: 20px;
  opacity: 0.8;
}

.error-message {
  background: #fee2e2;
  color: #dc2626;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 15px;
  font-size: 14px;
}

.input-group {
  margin-bottom: 15px;
}

.input-group label {
  font-size: 13px;
  display: block;
  margin-bottom: 5px;
}

.input-group input {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  border-radius: 8px;
  border: none;
  outline: none;
}

.password-wrapper {
  position: relative;
}

.password-wrapper input {
  width: 100%;
  box-sizing: border-box;
  padding-right: 40px;
}

.toggle {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
}

.options {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-bottom: 15px;
}

.options a {
  color: #fff;
  text-decoration: underline;
}

button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 10px;
  background: #fff;
  color: #333;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #eee;
}

.footer-text {
  margin-top: 15px;
  font-size: 13px;
  text-align: center;
}

.link {
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
}
</style>