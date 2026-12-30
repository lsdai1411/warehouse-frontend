// Trùng với ràng buộc của RegisterRequest ở back-end; back-end vẫn là nơi kiểm tra thật
const required = (value) => !!value?.trim() || 'Không được để trống'

export const fullNameRules = [
  required,
  (value) => value.length <= 100 || 'Họ tên tối đa 100 ký tự.',
]

export const usernameRules = [
  required,
  (value) =>
    (value.trim().length >= 3 && value.trim().length <= 50) ||
    'Tên đăng nhập dài từ 3 đến 50 ký tự.',
  (value) =>
    /^[A-Za-z0-9._-]+$/.test(value.trim()) || 'Tên đăng nhập chỉ gồm chữ không dấu, số và . _ -',
]

// Mật khẩu được gửi nguyên văn, kể cả dấu cách, nên không trim
export const passwordRules = [
  (value) => !!value || 'Không được để trống',
  (value) => value.length >= 8 || 'Mật khẩu cần ít nhất 8 ký tự.',
  (value) =>
    new TextEncoder().encode(value).length <= 72 ||
    'Mật khẩu quá dài: tối đa 72 byte (khoảng 72 ký tự không dấu, ít hơn nếu có dấu).',
]
