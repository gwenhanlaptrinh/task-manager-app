import storage from '../util/storage.js';

const init = {
  tasks: storage.get(),
  filters: { status: 'all', category: 'All', search: '', sort: 'newest' },
  editingId: null,
  quote: { text: 'Có công mài sắt có ngày nên kim', author: '' },
};

const actions = {
  ADD_TASK(state, args) {
    const payload = args?.[0] ?? {};
    const title = (payload.title ?? '').trim();
    const desc = (payload.desc ?? '').trim();
    const category = payload.category || 'Work';

    if (!title) return state;

    const newTask = {
      id: Date.now().toString(),
      title,
      desc,
      category,
      done: false,
      createdAt: Date.now(),
    };

    const nextTasks = [newTask, ...state.tasks];
    storage.set(nextTasks);

    return {
      ...state,
      tasks: nextTasks,
    };

  },

  TOGGLE_TASK(state, args) {
    const taskId = args?.[0];
    if (!taskId) return state;
    const nextTasks = state.tasks.map((task) =>
      task.id === taskId ? { ...task, done: !task.done } : task
    );
    storage.set(nextTasks);
    return {
      ...state,
      tasks: nextTasks,
    };

  },
  DELETE_TASK(state, args) {
    const taskId = args?.[0];
    if (!taskId) return state;
    const nextTasks = state.tasks.filter((task) => task.id !== taskId);
    storage.set(nextTasks);
    return {
      ...state,
      tasks: nextTasks,
    };

  }
};

export default function reducer(state = init, action, args = []) {
  const handler = actions[action];
  return handler ? handler(state, args) : state;
}