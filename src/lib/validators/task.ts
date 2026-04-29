import { z } from 'zod';

export const groupSchema = z.object({
  name: z.string().trim().min(2, '업무 그룹명을 입력하세요.').max(50),
  creatorId: z.string().min(1),
  ownerId: z.string().min(1),
  departmentId: z.string().min(1),
  period: z.enum(['매일', '매주', '매월', '매년']),
  startDate: z.string().min(10),
  endDate: z.string().min(10),
  plannedHours: z.coerce.number().min(1).max(24),
  status: z.enum(['대기', '진행중', '완료', '실패']),
  active: z.enum(['활성화', '비활성화']).default('활성화'),
});

export const subTaskSchema = z.object({
  name: z.string().trim().min(2, '하위 업무명을 입력하세요.').max(50),
  creatorId: z.string().min(1),
  ownerId: z.string().min(1),
  period: z.enum(['매일', '매주', '매월', '매년']),
  startDate: z.string().min(10),
  endDate: z.string().min(10),
  plannedHours: z.coerce.number().min(1).max(24),
  status: z.enum(['대기', '진행중', '완료', '실패']),
  active: z.enum(['활성화', '비활성화']).default('활성화'),
});

export const documentMappingSchema = z.object({
  documentId: z.string().min(1),
});
