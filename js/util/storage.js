const TASKS_STORAGE_KEY = 'tasks';

export default {
  get() {
      const tasks = localStorage.getItem(TASKS_STORAGE_KEY);
      return tasks ? JSON.parse(tasks) : [];
  },
  set(tasks) {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  },
};