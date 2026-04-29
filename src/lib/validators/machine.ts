import { z } from 'zod';

export const machineUpdateSchema = z.object({
  editableAlias: z.string().trim().min(2).max(30),
  username: z.string().trim().min(2).max(30),
  departmentId: z.string().min(1),
  status: z.enum(['온라인', '오프라인', '점검중']),
});
