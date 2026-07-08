import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Task {
  _id: string
  name: string
  description: string
  frequency: 'daily' | 'weekly' | 'monthly'
  reminder: string
  status: 'active' | 'archived'
  createdAt: string
  updatedAt: string
}

export interface Checkin {
  _id: string
  taskId: string
  date: string
  note: string
  images: string[]
  createdAt: string
}

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([])
  const checkins = ref<Checkin[]>([])
  
  const activeTasks = computed(() => tasks.value.filter(t => t.status === 'active'))
  const archivedTasks = computed(() => tasks.value.filter(t => t.status === 'archived'))
  
  function setTasks(data: Task[]) {
    tasks.value = data
  }
  
  function addTask(task: Task) {
    tasks.value.unshift(task)
  }
  
  function updateTask(updatedTask: Task) {
    const index = tasks.value.findIndex(t => t._id === updatedTask._id)
    if (index !== -1) {
      tasks.value[index] = updatedTask
    }
  }
  
  function deleteTask(taskId: string) {
    tasks.value = tasks.value.filter(t => t._id !== taskId)
  }
  
  function setCheckins(data: Checkin[]) {
    checkins.value = data
  }
  
  function addCheckin(checkin: Checkin) {
    checkins.value.unshift(checkin)
  }
  
  return {
    tasks,
    checkins,
    activeTasks,
    archivedTasks,
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    setCheckins,
    addCheckin
  }
})
