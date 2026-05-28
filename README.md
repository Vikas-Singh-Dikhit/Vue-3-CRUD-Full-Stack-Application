# Vue 3 CRUD Full-Stack Application

> A **production-ready full-stack Vue 3 application** demonstrating modern frontend architecture with TypeScript, Axios integration, and backend Node.js/Express server. Perfect for showcasing Vue 3 composition API and REST API consumption patterns.

---

## 🎯 Project Overview

A complete CRUD (Create, Read, Update, Delete) application built with Vue 3 and Vite. Features a responsive frontend with TypeScript type safety and a Node.js/Express backend with MongoDB persistence. Demonstrates best practices in modern web development and full-stack integration.

---

## ✨ Key Features

- ✅ **Complete CRUD Operations** - Create, read, update, delete functionality
- 📱 **Vue 3 Composition API** - Modern Vue development patterns
- 🎨 **Responsive Design** - Mobile-friendly interface
- ⚡ **Vite Build Tool** - Lightning-fast development and production builds
- 🔐 **TypeScript** - Full type safety across application
- 🌐 **Axios Integration** - Clean HTTP client for API calls
- 🎯 **Vue Router** - Client-side navigation
- 📦 **Modular Components** - Reusable, composable components
- 🔄 **State Management** - Efficient state handling
- ♿ **Accessibility** - Semantic HTML and ARIA labels

---

## 🛠️ Tech Stack

### Frontend
- **Vue 3.5** - Progressive JavaScript framework
- **TypeScript 6** - Type-safe development
- **Vite 8** - Modern build tool
- **Vue Router 5** - Client-side routing
- **Axios** - HTTP client
- **TailwindCSS** - Utility styling (if configured)

### Backend
- **Node.js** - Runtime environment
- **Express 4** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication (if implemented)
- **bcryptjs** - Password hashing

---

## 📁 Project Structure

```
vue_crud/
├── src/
│   ├── components/
│   │   ├── CRUDTable.vue         # Main data table
│   │   ├── CreateForm.vue        # Create item form
│   │   ├── EditModal.vue         # Edit item modal
│   │   ├── DeleteConfirm.vue     # Delete confirmation
│   │   └── LoadingSpinner.vue    # Loading indicator
│   │
│   ├── views/
│   │   ├── Home.vue              # Home page
│   │   ├── Items.vue             # Items list view
│   │   ├── ItemDetail.vue        # Single item detail
│   │   └── Create.vue            # Create page
│   │
│   ├── services/
│   │   ├── api.ts                # API client configuration
│   │   ├── itemService.ts        # Item API calls
│   │   └── authService.ts        # Auth API calls (if applicable)
│   │
│   ├── stores/
│   │   └── itemStore.ts          # State management
│   │
│   ├── router/
│   │   └── index.ts              # Route definitions
│   │
│   ├── App.vue                   # Root component
│   ├── main.ts                   # Entry point
│   └── style.css                 # Global styles
│
├── BE/
│   ├── models/
│   │   └── Item.js               # MongoDB schema
│   ├── routes/
│   │   └── items.js              # API routes
│   ├── controllers/
│   │   └── itemController.js     # Request handlers
│   ├── app.js                    # Express app
│   ├── server.js                 # Server entry
│   └── package.json
│
├── package.json                  # Frontend dependencies
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript config
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ & npm
- MongoDB 5+ (local or Atlas)

### Frontend Setup

```bash
# 1. Navigate to frontend
cd vue_crud

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# Open http://localhost:5173
```

### Backend Setup

```bash
# 1. Navigate to backend
cd vue_crud/BE

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# Update .env with:
# MONGODB_URI=mongodb://localhost:27017/vue_crud
# PORT=5000

# 4. Start backend server
npm run dev
```

---

## 🔌 API Endpoints

The backend provides RESTful API:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/items` | Get all items |
| `POST` | `/api/items` | Create new item |
| `GET` | `/api/items/:id` | Get single item |
| `PUT` | `/api/items/:id` | Update item |
| `DELETE` | `/api/items/:id` | Delete item |

---

## 💻 Frontend Components

### CRUD Table Component
```vue
<template>
  <div>
    <table class="min-w-full border">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item._id">
          <td>{{ item._id }}</td>
          <td>{{ item.name }}</td>
          <td>
            <button @click="edit(item)">Edit</button>
            <button @click="deleteItem(item._id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Item {
  _id: string;
  name: string;
}

const items = ref<Item[]>([]);

const edit = (item: Item) => {
  // Edit logic
};

const deleteItem = (id: string) => {
  // Delete logic
};
</script>
```

### API Service
```typescript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const itemService = {
  getAll() {
    return axios.get(`${API_URL}/items`);
  },
  create(data: any) {
    return axios.post(`${API_URL}/items`, data);
  },
  update(id: string, data: any) {
    return axios.put(`${API_URL}/items/${id}`, data);
  },
  delete(id: string) {
    return axios.delete(`${API_URL}/items/${id}`);
  }
};
```

---

## 🧪 Testing

### Test API Connection
```bash
# Get all items
curl http://localhost:5000/api/items

# Create item
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item"}'

# Update item
curl -X PUT http://localhost:5000/api/items/[id] \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'

# Delete item
curl -X DELETE http://localhost:5000/api/items/[id]
```

---

## 🚀 Deployment

### Frontend - Vercel/Netlify
```bash
npm run build
# Deploy dist/ folder
```

### Backend - Heroku/Railway
```bash
# Set environment variables
# Deploy to cloud provider
npm run build
npm start
```

---

## 📊 Vue 3 Composition API Pattern

Modern Vue 3 example:

```typescript
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { itemService } from '@/services/itemService';

interface Item {
  _id: string;
  name: string;
  description?: string;
}

const items = ref<Item[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

const total = computed(() => items.value.length);

const fetchItems = async () => {
  loading.value = true;
  try {
    const { data } = await itemService.getAll();
    items.value = data;
  } catch (err) {
    error.value = (err as Error).message;
  } finally {
    loading.value = false;
  }
};

const createItem = async (name: string) => {
  try {
    const { data } = await itemService.create({ name });
    items.value.push(data);
  } catch (err) {
    error.value = (err as Error).message;
  }
};

const deleteItem = async (id: string) => {
  try {
    await itemService.delete(id);
    items.value = items.value.filter(item => item._id !== id);
  } catch (err) {
    error.value = (err as Error).message;
  }
};

onMounted(() => {
  fetchItems();
});
</script>
```

---

## 🎯 Features to Add

- [ ] User authentication
- [ ] Advanced search & filtering
- [ ] Pagination
- [ ] Sorting
- [ ] Export to CSV
- [ ] Real-time updates (WebSockets)
- [ ] Image upload
- [ ] Validation messages
- [ ] Toast notifications
- [ ] Undo/Redo functionality

---

## 👨‍💻 Skills Demonstrated

✅ Vue 3 & Composition API  
✅ TypeScript type safety  
✅ Vite build tooling  
✅ Vue Router navigation  
✅ REST API consumption  
✅ Full-stack development  
✅ Backend Node.js/Express  
✅ MongoDB database design  
✅ Responsive design  
✅ Component architecture  

---

## 📄 License

MIT License

---

## 🤝 Contributing

Contributions welcome! Please ensure code follows the existing patterns and includes proper TypeScript types.
