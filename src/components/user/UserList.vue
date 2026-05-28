<script lang="ts">
import { defineComponent, ref, reactive, onMounted } from "vue";
import { usersAPI } from "../../services/api";
import { useAuth } from "../../composables/useAuth";

export default defineComponent({
  name: "UserList",
  setup() {
    const { logout, user } = useAuth();
    const users = ref<Array<{ _id?: string; id?: string; name: string; email: string; role: string }>>([]);
    const isLoading = ref(false);
    const isSubmitting = ref(false);
    const deletingUserId = ref<string | null>(null);
    const error = ref("");

    const newUser = reactive({
      name: "",
      email: "",
      password: "",
      role: "Viewer",
    });

    const editUserId = ref<string | null>(null);
    const editUserData = reactive({
      name: "",
      email: "",
      role: "Viewer",
    });

    const resetNewUser = () => {
      newUser.name = "";
      newUser.email = "";
      newUser.password = "";
      newUser.role = "Viewer";
    };

    const resetEditData = () => {
      editUserData.name = "";
      editUserData.email = "";
      editUserData.role = "Viewer";
    };

    const loadUsers = async () => {
      isLoading.value = true;
      error.value = "";
      try {
        const response = await usersAPI.getUsers();
        users.value = response.data;
      } catch (err: any) {
        error.value = "Failed to load users";
        console.error(err);
      } finally {
        isLoading.value = false;
      }
    };

    const addUser = async () => {
      if (!newUser.name.trim() || !newUser.email.trim() || !newUser.password) {
        error.value = "Please fill in name, email and password";
        return;
      }

      isSubmitting.value = true;
      error.value = "";

      try {
        await usersAPI.createUser({
          name: newUser.name.trim(),
          email: newUser.email.trim(),
          password: newUser.password,
          role: newUser.role,
        });
        resetNewUser();
        await loadUsers();
      } catch (err: any) {
        error.value = err.response?.data?.message || "Failed to add user";
      } finally {
        isSubmitting.value = false;
      }
    };

    const startEdit = (user: any) => {
      editUserId.value = user._id || user.id;
      editUserData.name = user.name;
      editUserData.email = user.email;
      editUserData.role = user.role;
    };

    const saveUser = async () => {
      if (!editUserData.name.trim() || !editUserData.email.trim() || !editUserId.value) {
        return;
      }

      isSubmitting.value = true;
      try {
        await usersAPI.updateUser(editUserId.value, {
          name: editUserData.name.trim(),
          email: editUserData.email.trim(),
          role: editUserData.role,
        });
        editUserId.value = null;
        resetEditData();
        await loadUsers();
      } catch (err: any) {
        error.value = "Failed to update user";
      } finally {
        isSubmitting.value = false;
      }
    };

    const cancelEdit = () => {
      editUserId.value = null;
      resetEditData();
    };

    const deleteUser = async (id?: string) => {
      if (!id || !confirm("Are you sure you want to delete this user?")) return;

      deletingUserId.value = id;
      try {
        await usersAPI.deleteUser(id);
        await loadUsers();
      } catch (err: any) {
        error.value = "Failed to delete user";
      } finally {
        deletingUserId.value = null;
      }
    };

    const isEditing = (id?: string) => editUserId.value === id;

    onMounted(() => {
      loadUsers();
    });

    return {
      users,
      isLoading,
      isSubmitting,
      deletingUserId,
      error,
      newUser,
      editUserId,
      editUserData,
      addUser,
      startEdit,
      saveUser,
      cancelEdit,
      deleteUser,
      isEditing,
      logout,
      user,
    };
  },
});
</script>

<template>
  <div class="user-list">
    <div class="navbar">
      <h1>User Dashboard</h1>
      <div class="user-info">
        <span v-if="user">Welcome, {{ user.name }}</span>
        <button @click="logout" class="logout-btn">Logout</button>
      </div>
    </div>

    <div class="header-row">
      <div>
        <h2>User List</h2>
        <p class="subtitle">Demo CRUD table with add, edit, and delete actions.</p>
      </div>
      <div class="stats">Total users: {{ users.length }}</div>
    </div>

    <div v-if="error" class="error-message">{{ error }}</div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th class="actions-heading">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user._id || user.id">
            <template v-if="isEditing(user._id || user.id)">
              <td><input v-model="editUserData.name" placeholder="Name" /></td>
              <td><input v-model="editUserData.email" placeholder="Email" /></td>
              <td>
                <select v-model="editUserData.role">
                  <option>Admin</option>
                  <option>Editor</option>
                  <option>Viewer</option>
                </select>
              </td>
              <td class="actions">
                <button class="save" @click="saveUser" :disabled="isSubmitting">
                  {{ isSubmitting ? "Saving..." : "Save" }}
                </button>
                <button class="cancel" @click="cancelEdit" :disabled="isSubmitting">Cancel</button>
              </td>
            </template>
            <template v-else>
              <td>{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td>{{ user.role }}</td>
              <td class="actions">
                <button @click="startEdit(user)" :disabled="isSubmitting || deletingUserId !== null">Edit</button>
                <button
                  class="delete"
                  @click="deleteUser(user._id || user.id)"
                  :disabled="isSubmitting || deletingUserId !== null"
                >
                  {{ deletingUserId === (user._id || user.id) ? "Deleting..." : "Delete" }}
                </button>
              </td>
            </template>
          </tr>
          <tr v-if="users.length === 0 && !isLoading">
            <td colspan="4" class="empty-row">No users found. Add one below.</td>
          </tr>
          <tr v-if="isLoading && users.length === 0">
            <td colspan="4" class="empty-row">Loading users...</td>
          </tr>
        </tbody>
      </table>
    </div>

    <form class="user-form" @submit.prevent="addUser">
      <div class="form-head">
        <div>
          <h3>Add new user</h3>
          <p class="form-note">Enter the user's details and assign a role before adding. A default password will be assigned.</p>
        </div>
      </div>

      <div class="input-grid">
        <label>
          <span>Name</span>
          <input v-model="newUser.name" placeholder="Full name" required :disabled="isSubmitting || isLoading" />
        </label>
        <label>
          <span>Email</span>
          <input type="email" v-model="newUser.email" placeholder="user@example.com" required :disabled="isSubmitting || isLoading" />
        </label>
        <label>
          <span>Password</span>
          <input type="password" v-model="newUser.password" placeholder="Create password" required :disabled="isSubmitting || isLoading" />
        </label>
        <label>
          <span>Role</span>
          <select v-model="newUser.role" :disabled="isSubmitting || isLoading">
            <option>Viewer</option>
            <option>Editor</option>
            <option>Admin</option>
          </select>
        </label>
      </div>

      <div class="form-actions">
        <button type="submit" :disabled="isLoading">
          {{ isLoading ? "Adding..." : "Add User" }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.user-list {
  max-width: 960px;
  margin: 24px auto;
  padding: 24px;
  border-radius: 28px;
  background: #f8fafc;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.08);
  color: #111827;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid #e2e8f0;
}

.navbar h1 {
  margin: 0;
  font-size: 28px;
  color: #0f172a;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #475569;
}

.logout-btn {
  padding: 8px 16px;
  background: #ef4444;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s ease;
}

.logout-btn:hover {
  background: #dc2626;
}

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 24px;
}

.subtitle {
  margin: 6px 0 0;
  color: #475569;
  font-size: 14px;
}

.stats {
  font-weight: 700;
  color: #0f172a;
  background: #e2e8f0;
  padding: 10px 16px;
  border-radius: 999px;
}

.error-message {
  background: #fee2e2;
  color: #dc2626;
  padding: 12px 16px;
  border-radius: 12px;
  margin-bottom: 20px;
  font-size: 14px;
}

.table-wrap {
  overflow-x: auto;
  margin-bottom: 22px;
  border-radius: 22px;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.06);
  background: #ffffff;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 680px;
}

th,
td {
  padding: 16px 18px;
}

th {
  text-align: left;
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  background: #eef2ff;
  border-bottom: 1px solid #e2e8f0;
}

td {
  color: #334155;
  border-bottom: 1px solid #e5e7eb;
}

tbody tr:hover {
  background: #f8fafc;
}

.actions-heading {
  text-align: center;
}

.actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
}

button {
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  min-width: 88px;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.14s ease, box-shadow 0.14s ease, background-color 0.14s ease;
}

button:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(15, 23, 42, 0.12);
}

button.save {
  background: #22c55e;
  color: #fff;
}

button.cancel {
  background: #64748b;
  color: #fff;
}

button.delete {
  background: #ef4444;
  color: #fff;
}

button:not(.save):not(.cancel):not(.delete) {
  background: #2563eb;
  color: #fff;
}

.user-form {
  margin-top: 30px;
  padding: 26px;
  border-radius: 24px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55);
  display: grid;
  gap: 20px;
}

.form-head {
  display: block;
}

.form-note {
  margin: 8px 0 0;
  color: #64748b;
  font-size: 13px;
  line-height: 1.5;
}

.user-form h3 {
  margin: 0;
  color: #0f172a;
  letter-spacing: -0.02em;
}

.input-grid {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(3, minmax(220px, 1fr));
  margin-bottom: 0;
}

.input-grid label {
  display: grid;
  gap: 8px;
  color: #475569;
}

.input-grid label span {
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}

input,
select {
  /* width: 100%; */
  padding: 14px 16px;
  border: 1px solid #d1d5db;
  border-radius: 14px;
  background: #ffffff;
  outline: none;
  font-size: 14px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus,
select:focus {
  border-color: #60a5fa;
  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.18);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
}

.user-form button {
  width: auto;
  padding: 14px 26px;
  background: #2563eb;
  color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.18);
}

.empty-row {
  text-align: center;
  color: #64748b;
  padding: 24px 0;
}

@media (max-width: 780px) {
  .header-row {
    flex-direction: column;
    align-items: stretch;
  }

  .input-grid {
    grid-template-columns: 1fr;
  }

  .actions {
    flex-direction: column;
    align-items: stretch;
  }

  .stats {
    align-self: flex-start;
  }

  .form-actions {
    justify-content: stretch;
  }

  .user-form button {
    width: 100%;
  }
}
</style>