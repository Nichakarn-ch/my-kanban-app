<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Login</h2>
      <form @submit.prevent="handleLogin">
        <input v-model="username" type="text" placeholder="Username" required class="input" />
        <input v-model="password" type="password" placeholder="Password" required class="input" />

        <button type="submit" class="btn">Login</button>
      </form>
      <p class="mt-4 text-center">
        Don't have an account? <router-link to="/register" class="text-blue-500">Register</router-link>
      </p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const username = ref("");
const password = ref("");

const handleLogin = () => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u: any) => u.username === username.value && u.password === password.value);
  
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    router.push("/kanban");
  } else {
    alert("Invalid username or password!");
  }
};
</script>

<style scoped>
.input {
  display: block;
  width: 85%;
  margin: 12px auto;
  padding: 14px 16px;
  border: 1px solid #a0e7e5;        /* ขอบฟ้า-มิ้นต์อ่อน */
  border-radius: 12px;
  font-size: 15px;
  font-weight: 400;
  background-color: #e0f7f5;        /* พื้นหลังมิ้นต์ very pale */
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.input:focus {
  outline: none;
  border-color: #5fdde4;            /* สีฟ้าเข้มเมื่อโฟกัส */
  box-shadow: 0 4px 12px rgba(95,221,228,0.3);
  background-color: #ffffff;
}

.btn {
  width: 85%;
  margin: 20px auto 0 auto;
  padding: 14px;
  font-size: 16px;
  font-weight: 500;
  color: white;
  background: linear-gradient(90deg, #a0e7e5, #b9fbc0, #d0f4de); /* Gradient pastel: ฟ้า → เขียวมิ้นต์ → เขียวอ่อน */
  border: none;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  transition: all 0.2s ease;
  display: block;
}

.btn:hover {
  background: linear-gradient(90deg, #8fe1de, #aefab0, #c8f1d6); /* เฉดเข้มขึ้นเล็กน้อยเมื่อ hover */
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.1);
}

.btn:active {
  transform: translateY(0);
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

p {
  font-size: 14px;
  color: #6b7280;
  text-align: center;
  margin-top: 16px;
}

p .text-blue-500 {
  color: #5fdde4; /* ลิงก์สีฟ้า-มิ้นต์ */
}

p .text-blue-500:hover {
  text-decoration: underline;
}

/* พื้นหลังฟอร์ม */
.bg-white {
  background-color: #e0f7f5; /* ฟอร์มพื้นหลัง pastel mint very pale */
}
</style>