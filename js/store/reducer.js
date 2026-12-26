const init = {
  tasks: [
    { id: "1", title: "Học JavaScript", desc: "Ôn Closures và Scope", category: "Study", done: true, createdAt: 1 },
    { id: "2", title: "Làm báo cáo tuần", desc: "", category: "Work", done: false, createdAt: 2 },
    { id: "3", title: "Đi chợ", desc: "Mua rau, trứng", category: "Personal", done: false, createdAt: 3 },
  ],
  filters: { status: "all", category: "All", search: "", sort: "newest" },
  editingId: null,
  quote: { text: "Có công mài sắt có ngày nên kim", author: "" },
}

const actions = {
  ADD_TASK(state, args) {
    console.log('ADD_TASK', args)
    const payload = args?.[0] ?? {}
    const title = (payload.title ?? '').trim()
    const desc = (payload.desc ?? '').trim()
    const category = payload.category ?? 'Work'
    
    const newTask = {
      id: Date.now().toString(),
      title,
      desc,
      category,
      done: false,
      createdAt: Date.now(),
    }
    return {
      ...state,
      tasks: [newTask, ...state.tasks]
    };

   //...state copy y chang các phần còn lại của state cũ, 
   // còn tasks: [newTask, ...state.tasks] thì đè riêng mảng tasks bằng 
   // một mảng mới có newTask đứng đầu rồi nối tiếp các task cũ.

  }

}

export default function reducer(state = init, action, args = []) {
  const handler = actions[action]
  return handler ? handler(state, args) : state
}