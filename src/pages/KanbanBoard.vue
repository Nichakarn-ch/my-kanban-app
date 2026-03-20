<template>
  <div :class="{ dark: darkMode }">
    <div class="header">
      <div class="left-buttons">
        <button @click="toggleDark">{{ darkMode ? '☀️ Light' : '🌙 Dark' }}</button>
        <button @click="clearAll">🧹 Clear All</button>
      </div>
      <button class="logout-btn" @click="logout">🚪 Logout</button>
    </div>

    <h1>Kanban Board</h1>

    <!-- Add Extra Column -->
<div class="add-column">
  <input v-model="newColumnName" placeholder="New Column Name" @keyup.enter="addColumn"/>
  <button @click="addColumn">➕ Add Column</button>
</div>

<!-- Invite Members (ย้ายมาด้านล่าง Add Column) -->
<div class="invite">
  <input v-model="inviteUsername" placeholder="Invite username" @keyup.enter="inviteUser"/>
  <button @click="inviteUser">➕ Invite</button>
  <div v-if="inviteError" class="error">{{ inviteError }}</div>
</div>

    <div class="board">
      <!-- TO DO -->
      <div class="column todo" @dragover.prevent @drop="dropTask('todo')">
        <div class="column-header">
          <h2 v-if="!editingColumn.todo" @dblclick="startEditColumn('todo')">{{ columnNames.todo }}</h2>
          <div v-else>
            <input v-model="columnNames.todo" @keyup.enter="saveEditColumn('todo')" />
            <button @click="saveEditColumn('todo')">💾</button>
          </div>
          <button @click="deleteColumn('todo')">❌</button>
        </div>
        <input v-model="newTask" @keyup.enter="addTask" placeholder="Add task"/>
        <button @click="addTask">Add</button>
        <div v-for="task in todo" :key="task.id" class="card" draggable="true"
             @dragstart="dragStart(task, 'todo')" @dragover.prevent="dragOver(task,'todo')">
          <div v-if="editingId === task.id">
            <input v-model="editingText" @keyup.enter="saveEdit(task)"/>
            <button @click="saveEdit(task)">💾</button>
          </div>
          <div v-else>
            <b>{{ task.title }}</b>
            <div class="date">{{ task.date }}</div>
            <div class="assignees">
              <span v-for="user in task.assignees" :key="user.id" class="assignee">
                {{ user.username }}
                <button @click="removeAssignee(task, user)">x</button>
              </span>
            </div>
            <select v-model="task.assigneeSelect" 
                    @change="addAssignee(task, registeredUsers.find(u => u.id === Number(task.assigneeSelect)))">
              <option value="" disabled>Add Assignee</option>
              <option v-for="user in registeredUsers" :key="user.id" :value="user.id">{{ user.username }}</option>
            </select>
            <button @click="startEdit(task)">✏️</button>
            <button @click="deleteTodo(task.id)">❌</button>
          </div>
        </div>
      </div>

      <!-- DOING -->
      <div class="column doing" @dragover.prevent @drop="dropTask('doing')">
        <div class="column-header">
          <h2 v-if="!editingColumn.doing" @dblclick="startEditColumn('doing')">{{ columnNames.doing }}</h2>
          <div v-else>
            <input v-model="columnNames.doing" @keyup.enter="saveEditColumn('doing')" />
            <button @click="saveEditColumn('doing')">💾</button>
          </div>
          <button @click="deleteColumn('doing')">❌</button>
        </div>
        <div v-for="task in doing" :key="task.id" class="card" draggable="true"
             @dragstart="dragStart(task, 'doing')" @dragover.prevent="dragOver(task,'doing')">
          <div v-if="editingId === task.id">
            <input v-model="editingText" @keyup.enter="saveEdit(task)"/>
            <button @click="saveEdit(task)">💾</button>
          </div>
          <div v-else>
            <b>{{ task.title }}</b>
            <div class="date">{{ task.date }}</div>
            <div class="assignees">
              <span v-for="user in task.assignees" :key="user.id" class="assignee">
                {{ user.username }}
                <button @click="removeAssignee(task, user)">x</button>
              </span>
            </div>
            <select v-model="task.assigneeSelect" 
                    @change="addAssignee(task, registeredUsers.find(u => u.id === Number(task.assigneeSelect)))">
              <option value="" disabled>Add Assignee</option>
              <option v-for="user in registeredUsers" :key="user.id" :value="user.id">{{ user.username }}</option>
            </select>
            <button @click="startEdit(task)">✏️</button>
            <button @click="deleteDoing(task.id)">❌</button>
          </div>
        </div>
      </div>

      <!-- DONE -->
      <div class="column done" @dragover.prevent @drop="dropTask('done')">
        <div class="column-header">
          <h2 v-if="!editingColumn.done" @dblclick="startEditColumn('done')">{{ columnNames.done }}</h2>
          <div v-else>
            <input v-model="columnNames.done" @keyup.enter="saveEditColumn('done')" />
            <button @click="saveEditColumn('done')">💾</button>
          </div>
          <button @click="deleteColumn('done')">❌</button>
        </div>
        <div v-for="task in done" :key="task.id" class="card" draggable="true"
             @dragstart="dragStart(task, 'done')" @dragover.prevent="dragOver(task,'done')">
          <div v-if="editingId === task.id">
            <input v-model="editingText" @keyup.enter="saveEdit(task)"/>
            <button @click="saveEdit(task)">💾</button>
          </div>
          <div v-else>
            <b>{{ task.title }}</b>
            <div class="date">{{ task.date }}</div>
            <div class="assignees">
              <span v-for="user in task.assignees" :key="user.id" class="assignee">
                {{ user.username }}
                <button @click="removeAssignee(task, user)">x</button>
              </span>
            </div>
            <select v-model="task.assigneeSelect" 
                    @change="addAssignee(task, registeredUsers.find(u => u.id === Number(task.assigneeSelect)))">
              <option value="" disabled>Add Assignee</option>
              <option v-for="user in registeredUsers" :key="user.id" :value="user.id">{{ user.username }}</option>
            </select>
            <button @click="startEdit(task)">✏️</button>
            <button @click="deleteDone(task.id)">❌</button>
          </div>
        </div>
      </div>

      <!-- EXTRA COLUMNS -->
      <div v-for="col in extraColumns" :key="col.id" class="column extra-column"
           @dragover.prevent
           @drop="dropTask(col.id.toString())">
        <div class="column-header">
          <h2 v-if="!editingColumn[col.id]" @dblclick="startEditColumn(col.id)">{{ columnNames[col.id] }}</h2>
          <div v-else>
            <input v-model="columnNames[col.id]" @keyup.enter="saveEditColumn(col.id)" />
            <button @click="saveEditColumn(col.id)">💾</button>
          </div>
          <button @click="deleteColumn(col.id)">❌</button>
        </div>
        <div v-for="task in col.tasks" :key="task.id" class="card" draggable="true"
             @dragstart="dragStart(task, col.id.toString())"
             @dragover.prevent="dragOver(task, col.id.toString())">
          <div v-if="editingId === task.id">
            <input v-model="editingText" @keyup.enter="saveEdit(task)"/>
            <button @click="saveEdit(task)">💾</button>
          </div>
          <div v-else>
            <b>{{ task.title }}</b>
            <div class="date">{{ task.date }}</div>
            <div class="assignees">
              <span v-for="user in task.assignees" :key="user.id" class="assignee">
                {{ user.username }}
                <button @click="removeAssignee(task, user)">x</button>
              </span>
            </div>
            <select v-model="task.assigneeSelect"
                    @change="addAssignee(task, registeredUsers.find(u => u.id === Number(task.assigneeSelect)))">
              <option value="" disabled>Add Assignee</option>
              <option v-for="user in registeredUsers" :key="user.id" :value="user.id">{{ user.username }}</option>
            </select>
            <button @click="startEdit(task)">✏️</button>
            <button @click="deleteTaskFromExtra(col.id, task.id)">❌</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

interface User { id: number; username: string }
interface Task { id: number; title: string; date: string; assignees: User[]; assigneeSelect?: number | '' }

const todo = ref<Task[]>([])
const doing = ref<Task[]>([])
const done = ref<Task[]>([])
const extraColumns = ref<{ id: number; name: string; tasks: Task[] }[]>([])

const newTask = ref('')
const newColumnName = ref('')
const darkMode = ref(false)
const editingId = ref<number | null>(null)
const editingText = ref('')
const currentUser = ref<User | null>(null)
const registeredUsers = ref<User[]>([])
const inviteUsername = ref('')
const inviteError = ref('')

const editingColumn = ref<Record<string|number, boolean>>({ todo:false, doing:false, done:false })
const columnNames = ref<Record<string|number,string>>({ todo:'To Do', doing:'Doing', done:'Done' })

const draggedTask = ref<Task | null>(null)
const fromList = ref<string | null>(null)

// --- Drag & Drop ---
function dragStart(task: Task, listName: string){ draggedTask.value = task; fromList.value = listName }
function getList(name: string){
  if(name==='todo') return todo.value
  if(name==='doing') return doing.value
  if(name==='done') return done.value
  const col = extraColumns.value.find(c => c.id === Number(name))
  return col ? col.tasks : null
}
function dragOver(task: Task, listName: string){
  if(!draggedTask.value || draggedTask.value.id===task.id) return
  const list = getList(listName)
  if(!list) return
  const fromIndex = list.findIndex(t=>t.id===draggedTask.value!.id)
  const toIndex = list.findIndex(t=>t.id===task.id)
  if(fromIndex===-1 || toIndex===-1) return
  const moved = list.splice(fromIndex,1)[0]
  list.splice(toIndex,0,moved)
}
function dropTask(targetListName: string){
  if(!draggedTask.value) return
  const from = fromList.value ? getList(fromList.value) : null
  const to = getList(targetListName)
  if(!from || !to || from===to){ draggedTask.value=null; fromList.value=null; return }
  const i = from.findIndex(t=>t.id===draggedTask.value!.id)
  if(i!==-1){ const moved=from.splice(i,1)[0]; to.push(moved) }
  draggedTask.value=null
  fromList.value=null
}

// --- Task CRUD ---
function addTask(){ 
  if(!newTask.value.trim() || !currentUser.value) return
  todo.value.push({ id: Date.now(), title: newTask.value, date: new Date().toLocaleString(), assignees: [currentUser.value], assigneeSelect: '' })
  newTask.value=''
}
function deleteTodo(id: number){ todo.value = todo.value.filter(t=>t.id!==id) }
function deleteDoing(id: number){ doing.value = doing.value.filter(t=>t.id!==id) }
function deleteDone(id: number){ done.value = done.value.filter(t=>t.id!==id) }
function startEdit(task: Task){ editingId.value = task.id; editingText.value = task.title }
function saveEdit(task: Task){ task.title = editingText.value; editingId.value = null }
function clearAll(){ todo.value=[]; doing.value=[]; done.value=[]; extraColumns.value=[] }

// --- Assignee ---
function addAssignee(task: Task, userObj: User | undefined){
  if(!userObj) return
  if(!task.assignees.find(u=>u.id===userObj.id)){
    task.assignees.push({ ...userObj })
  }
  task.assigneeSelect = ''
}
function removeAssignee(task: Task, userObj: User){
  task.assignees = task.assignees.filter(u=>u.id!==userObj.id)
}

// --- Columns ---
function addColumn(){ 
  if(!newColumnName.value.trim()) return
  const newId = Date.now()
  extraColumns.value.push({id: newId, name: newColumnName.value, tasks: []})
  columnNames.value = { ...columnNames.value, [newId]: newColumnName.value } // <- แก้ตรงนี้
  newColumnName.value = ''
}
function deleteTaskFromExtra(colId: number, taskId: number){ const col = extraColumns.value.find(c => c.id === colId); if(col) col.tasks = col.tasks.filter(t => t.id !== taskId) }
function startEditColumn(col: string | number){ 
  editingColumn.value[col] = true
  if(typeof col === 'number') {
    const found = extraColumns.value.find(c => c.id === col)
    if(found) columnNames.value = { ...columnNames.value, [col]: found.name }
  }
}
function saveEditColumn(col: string | number){
  editingColumn.value[col]=false
  if(typeof col==='number'){ const c = extraColumns.value.find(c=>c.id===col); if(c) c.name=columnNames.value[col] }
}
function deleteColumn(col: string | number){
  if(col==='todo'){ todo.value=[]; columnNames.value.todo='To Do'; }
  else if(col==='doing'){ doing.value=[]; columnNames.value.doing='Doing'; }
  else if(col==='done'){ done.value=[]; columnNames.value.done='Done'; }
  else{ extraColumns.value = extraColumns.value.filter(c=>c.id!==col) }
}

// --- Dark Mode ---
function toggleDark(){ darkMode.value = !darkMode.value }

// --- Logout ---
function logout(){ localStorage.removeItem("currentUser"); window.location.href="/login" }

// --- Invite Member ---
function inviteUser(){
  inviteError.value = ''
  const username = inviteUsername.value.trim()
  if(!username){ inviteError.value='Username required'; return }
  if(registeredUsers.value.find(u=>u.username===username)){ inviteError.value='User already exists'; return }
  const newUser: User = { id: Date.now(), username }
  registeredUsers.value.push(newUser)
  localStorage.setItem('users', JSON.stringify(registeredUsers.value))
  inviteUsername.value=''
}

// --- Load / Save ---
onMounted(()=>{
  const user = localStorage.getItem("currentUser")
  if(!user){ window.location.href="/login"; return }
  currentUser.value = JSON.parse(user)
  registeredUsers.value = JSON.parse(localStorage.getItem("users") || '[]')
  const data = JSON.parse(localStorage.getItem('kanban') || '{}')
  todo.value = data.todo || []
  doing.value = data.doing || []
  done.value = data.done || []
  extraColumns.value = data.extraColumns || []
  const savedDark = localStorage.getItem('darkMode')
  if(savedDark!==null) darkMode.value=JSON.parse(savedDark)
})

watch([todo, doing, done, extraColumns], ()=>{ 
  localStorage.setItem('kanban', JSON.stringify({ todo: todo.value, doing: doing.value, done: done.value, extraColumns: extraColumns.value })) 
}, { deep: true })
watch(darkMode, ()=> localStorage.setItem('darkMode', JSON.stringify(darkMode.value)))
</script>

<style>
.header { display:flex; justify-content:space-between; align-items:center; padding:10px 20px; }
.left-buttons button{ margin-right:5px; }
.logout-btn{ background:red; color:white; }
.board { display:flex; gap:20px; padding:20px; overflow-x:auto; }
.column{ width:250px; padding:10px; border-radius:10px; }
.column-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:5px; }
.todo{ background:#ffe5e5; }
.doing{ background:#fff3cd; }
.done{ background:#d4edda; }
.extra-column{ background:#e0e0e0; }
.card{ background:white; padding:10px; margin-top:10px; border-radius:8px; cursor:grab; transition:0.2s; }
.card:hover{ transform:translateY(-3px); box-shadow:0 4px 10px rgba(0,0,0,0.15); }
.date{ font-size:12px; color:gray; }
.assignees{ margin:5px 0; }
.assignee{ background:#84bdf9; color:white; padding:2px 5px; border-radius:4px; margin-right:4px; display:inline-block; }
.assignee button{ background:red; border:none; color:white; margin-left:3px; border-radius:3px; cursor:pointer; }
button{ margin:3px; border:none; padding:5px 8px; border-radius:6px; cursor:pointer; background:#84bdf9; color:white; }
button:hover{ opacity:0.8; }
input, select{ padding:5px; border-radius:6px; border:1px solid #ccc; margin-right:5px; }
h1,h2{text-align:center;}
.dark{ background:#121212; color:white; }
.dark .column{ background:#1e1e1e !important; }
.dark .card{ background:#2a2a2a; color:white; }
.dark input,.dark select{ background:#333; color:white; border:1px solid #555; }
.dark .date{ color:#aaa; }
.invite {text-align: left;  /* ชิดซ้าย */margin: 10px 0;/* เว้นบนล่างเล็กน้อย */}
.error{ color:red; font-size:12px; margin-top:3px; }
</style>