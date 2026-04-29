import type { ActiveState, MachineStatus, Period, TaskStatus } from '@/types/domain';

export const PERIOD_OPTIONS: Period[] = ['매일', '매주', '매월', '매년'];
export const TASK_STATUS_OPTIONS: TaskStatus[] = ['대기', '진행중', '완료', '실패'];
export const ACTIVE_OPTIONS: ActiveState[] = ['활성화', '비활성화'];
export const MACHINE_STATUS_OPTIONS: MachineStatus[] = ['온라인', '오프라인', '점검중'];
