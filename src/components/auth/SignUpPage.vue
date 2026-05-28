<script lang="ts">
import { defineComponent, ref } from "vue";
import { useAuth } from "../../composables/useAuth";

export default defineComponent({
  name: "SignupPage",
  setup() {
    const { signup, isLoading, error, setError } = useAuth();

    const name = ref("");
    const email = ref("");
    const password = ref("");
    const confirmPassword = ref("");
    const showPassword = ref(false);

    const handleSignup = async () => {
      if (!name.value || !email.value || !password.value || !confirmPassword.value) {
        setError("Please fill in all fields");
        return;
      }

      if (password.value !== confirmPassword.value) {
        setError("Passwords do not match");
        return;
      }

      await signup(name.value, email.value, password.value);
    };

    return {
      name,
      email,
      password,
      confirmPassword,
      showPassword,
      isLoading,
      error,
      handleSignup,
    };
  },
});
</script>

<template>
  <div class="signup-container">
    <div class="signup-card">
      <h2>Create Account ✨</h2>
      <p class="subtitle">Join us and get started</p>

      <form @submit.prevent="handleSignup">
        <div v-if="error" class="error-message">{{ error }}</div>

        <div class="input-group">
          <label>Full Name</label>
          <input
            type="text"
            v-model="name"
            placeholder="Enter your name"
            required
            :disabled="isLoading"
          />
        </div>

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
              placeholder="Create password"
              required
              :disabled="isLoading"
            />
            <span class="toggle" @click="showPassword = !showPassword">
              {{ showPassword ? "🙈" : "👁️" }}
            </span>
          </div>
        </div>

        <div class="input-group">
          <label>Confirm Password</label>
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="confirmPassword"
            placeholder="Confirm password"
            required
            :disabled="isLoading"
          />
        </div>

        <button type="submit" :disabled="isLoading">
          {{ isLoading ? "Signing up..." : "Sign Up 🚀" }}
        </button>
      </form>

      <p class="footer-text">
				<router-link to="/login">
        	Already have an account? <span class="link">Login</span>
				</router-link>
			</p>
    </div>
  </div>
</template>

<style scoped>
.signup-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea, #764ba2);
  font-family: Arial, sans-serif;
}

.signup-card {
  width: 380px;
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
  opacity: 0.85;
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