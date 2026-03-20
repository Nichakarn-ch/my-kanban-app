<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Register</h2>
      <form @submit.prevent="handleSubmit">
        <input v-model="form.username" type="text" placeholder="Username" required class="input" />
        <input v-model="form.email" type="email" placeholder="Email" required class="input" />
        <input v-model="form.password" type="password" placeholder="Password" required class="input" />
        <input v-model="form.confirmPassword" type="password" placeholder="Confirm Password" required class="input" />

        <button type="submit" class="btn">Register</button>
      </form>
      <p class="mt-4 text-center">
        Already have an account? <router-link to="/login" class="text-blue-500">Login</router-link>
      </p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

interface Form {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const form = reactive<Form>({
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const handleSubmit = () => {
  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // บันทึกลง LocalStorage
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  users.push({ username: form.username, email: form.email, password: form.password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Register successful! Redirecting to login...");
  router.push("/login");
};
</script>

<style scoped>
.input {
  display: block;
  width: 85%;
  margin: 12px auto;
  padding: 14px 16px;
  border: 1px solid #d8bfd8;          /* สีม่วงอ่อน */
  border-radius: 12px;
  font-size: 15px;
  font-weight: 400;
  background-color: #fdf0f7;           /* สีชมพูพาสเทล */
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.input:focus {
  outline: none;
  border-color: #a3cef1;               /* สีฟ้าพาสเทล */
  box-shadow: 0 4px 12px rgba(163,206,241,0.3);
  background-color: #ffffff;
}

.btn {
  width: 85%;
  margin: 20px auto 0 auto;
  padding: 14px;
  font-size: 16px;
  font-weight: 500;
  color: white;
  background: linear-gradient(90deg, #a3cef1, #f9c0d0); /* ฟ้า → ชมพู */
  border: none;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  transition: all 0.2s ease;
  display: block;
}

.btn:hover {
  background: linear-gradient(90deg, #8fcbe5, #f6acc7); /* เฉดเข้มขึ้นเล็กน้อย */
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.1);
}

.btn:active {
  transform: translateY(0);
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

p {
  font-size: 14px;
  color: #6b7280; /* สีเทาอ่อนสบายตา */
  text-align: center;
  margin-top: 16px;
}

p .text-blue-500 {
  color: #a3cef1; /* ลิงก์ฟ้าพาสเทล */
}

p .text-blue-500:hover {
  text-decoration: underline;
}

/* พื้นหลังฟอร์ม */
.bg-white {
  background-color: #fff7fb; /* ฟอร์มพื้นหลังชมพู very pale */
}
</style>