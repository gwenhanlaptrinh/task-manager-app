import createStore from '../core/store.js';
import reducer from './reducer.js';
import withLogger from '../logger/logger.js';

const { attach, connect, dispatch } = createStore(withLogger(reducer));
//hieu don gian ham hoc nghia la. moi lan ham reducer duoc goi thi ham 
// withLogger se duoc goi truoc, va 
// ham withLogger se goi ham reducer de tinh toan ra state moi.
//luc dau tien ham reducer duoc goi thi prevState = undefined, action = undefined, args = undefined

// Gán tạm vào window để mở F12 -> Console gõ dispatch(...) test thử cho nhanh
window.dispatch = dispatch;

export { attach, connect, dispatch };

/**
 * THỨ TỰ CHẠY KHI RELOAD TRANG (F5):
 *
 * 1. store/index.js bắt đầu chạy dòng createStore(withLogger(reducer)):
 *    - JS đánh giá đối số từ trong ra ngoài trước: gọi withLogger(reducer).
 *    - withLogger(reducer) trả về hàm bọc (gọi tắt là loggedReducer).
 *
 * 2. Gọi vào core/store.js: createStore(loggedReducer)
 *    - Bên trong createStore chạy: let state = reducer(undefined, undefined);
 *    - Lúc này biến `reducer` thực chất đang giữ `loggedReducer`.
 *
 * 3. Chạy lớp vỏ loggedReducer trước -> mới gọi reducer gốc:
 *    - logger log Prev state: undefined & Argument action: undefined
 *      (do đặt console.log ở TRÊN dòng gọi reducer gốc).
 *    - logger gọi reducer gốc(undefined, undefined) -> kích hoạt default `state = init`.
 *    - reducer gốc trả về init (đọc tasks từ localStorage).
 *    - logger log Next state: { tasks: [...] } rồi trả về cho createStore gán vào `state`.
 *
 * 4. createStore trả về { attach, connect, dispatch } cho store/index.js export ra app.js.
 *
 * Tóm gọn:
 * - Lúc TẠO: withLogger chạy trước để bọc reducer gốc.
 * - Lúc CHẠY (reload / dispatch): luôn đi qua vỏ logger trước -> vào lõi reducer gốc.
 */