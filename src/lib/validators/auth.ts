import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().trim().min(2, '아이디를 입력하세요.').max(30),
  password: z.string().min(8, '비밀번호를 입력하세요.').max(64),
});
