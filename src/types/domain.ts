export type Period = '매일' | '매주' | '매월' | '매년';
export type TaskStatus = '대기' | '진행중' | '완료' | '실패';
export type ActiveState = '활성화' | '비활성화';
export type Role = '관리자' | '담당자';
export type MachineStatus = '온라인' | '오프라인' | '점검중';
export type LogStatus = '성공' | '실패' | '진행중';
export type DashboardPeriod = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface Department {
  id: string;
  code: string;
  name: string;
}

export interface AppUser {
  id: string;
  username: string;
  name: string;
  role: Role;
  departmentId: string;
  passwordHash: string;
}

export interface SessionUser {
  id: string;
  username: string;
  name: string;
  role: Role;
  departmentId: string;
}

export interface DocumentRef {
  id: string;
  number: string;
  title: string;
  drafter: string;
  approvedAt: string;
  url: string;
}

export interface SubTask {
  id: string;
  name: string;
  type: '하위 업무';
  creatorId: string;
  ownerId: string;
  period: Period;
  startDate: string;
  endDate: string;
  plannedHours: number;
  status: TaskStatus;
  active: ActiveState;
}

export interface TaskGroup {
  id: string;
  name: string;
  type: '업무그룹';
  creatorId: string;
  ownerId: string;
  departmentId: string;
  period: Period;
  startDate: string;
  endDate: string;
  plannedHours: number;
  status: TaskStatus;
  active: ActiveState;
  subtasks: SubTask[];
}

export interface TaskItem {
  id: string;
  groupId: string;
  subtaskId: string;
  assignedDate: string;
  departmentId: string;
  creatorId: string;
  ownerId: string;
  period: Period;
  plannedHours: number;
  status: TaskStatus;
  startTime?: string;
  endTime?: string;
  relatedDocumentId?: string;
}

export interface Machine {
  id: string;
  hostname: string;
  ipAddress: string;
  departmentId: string;
  username: string;
  editableAlias: string;
  agentVersion: string;
  status: MachineStatus;
  lastSeenAt: string;
}

export interface TaskLogLine {
  at: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
}

export interface TaskLog {
  id: string;
  taskItemId?: string;
  taskCode: string;
  taskName: string;
  departmentId: string;
  machineId: string;
  userId: string;
  startedAt: string;
  endedAt: string;
  durationSeconds: number;
  status: Exclude<LogStatus, '진행중'>;
  successCount: number;
  failureCount: number;
  logLines: TaskLogLine[];
}

export interface TrendMetric {
  key: DashboardPeriod;
  title: string;
  success: number;
  failure: number;
  rate: number;
}

export interface JobStatusSummary {
  total: number;
  running: number;
  success: number;
  failure: number;
  pending: number;
}

export interface RecentSubjectPoint {
  label: string;
  success: number;
  failure: number;
  duration: number;
}

export interface RpaUsageRow {
  userId: string;
  userName: string;
  departmentName: string;
  runCount: number;
  totalHours: number;
  successRate: number;
  avgDurationMinutes: number;
}

export interface AchievementCardMetric {
  id: DashboardPeriod;
  title: string;
  rate: number;
  statusLabel: string;
  period: Period;
  startDate: string;
  endDate: string;
  success: number;
  failure: number;
}

export interface OperationLinePoint {
  label: string;
  관리자: number;
  기획팀: number;
  품질팀: number;
  자동화팀: number;
}

export interface CompletionDonutDatum {
  department: string;
  value: number;
}

export interface SuccessFailurePoint {
  label: string;
  success: number;
  failure: number;
}

export interface PerformanceBarPoint {
  department: string;
  planned: number;
  completed: number;
}

export interface TaskListSummaryRow {
  id: string;
  taskName: string;
  creatorName: string;
  ownerName: string;
  period: Period;
  active: ActiveState;
}

export interface TaskMainRow {
  id: string;
  groupName: string;
  subtaskName: string;
  kind: string;
  creatorName: string;
  ownerName: string;
  period: Period;
  startTime?: string;
  endTime?: string;
  plannedHours: number;
  status: TaskStatus;
  relatedDocument?: DocumentRef;
}

export interface TaskGroupViewRow {
  id: string;
  name: string;
  type: string;
  departmentId: string;
  departmentName: string;
  creatorId: string;
  creatorName: string;
  ownerId: string;
  ownerName: string;
  period: Period;
  startDate: string;
  endDate: string;
  plannedHours: number;
  status: TaskStatus;
  active: ActiveState;
  subtasks: SubTaskViewRow[];
}

export interface SubTaskViewRow {
  id: string;
  name: string;
  type: string;
  creatorId: string;
  creatorName: string;
  ownerId: string;
  ownerName: string;
  period: Period;
  startDate: string;
  endDate: string;
  plannedHours: number;
  status: TaskStatus;
  active: ActiveState;
}

export interface TaskDetailItem {
  id: string;
  groupName: string;
  subtaskName: string;
  creatorName: string;
  ownerName: string;
  period: Period;
  assignedDate: string;
  startTime?: string;
  endTime?: string;
  status: TaskStatus;
  relatedDocument?: DocumentRef;
}

export interface TaskDetailSummaryRow {
  departmentId: string;
  departmentName: string;
  totalCount: number;
  completedCount: number;
  completionRate: number;
  items: TaskDetailItem[];
}

export interface DxLogRow {
  id: string;
  taskCode: string;
  taskName: string;
  departmentName: string;
  userName: string;
  machineName: string;
  startedAt: string;
  endedAt: string;
  durationSeconds: number;
  status: Exclude<LogStatus, '진행중'>;
  successCount: number;
  failureCount: number;
}

export interface DxLogDetail extends DxLogRow {
  lines: TaskLogLine[];
}

export interface DxViewFilters {
  departmentId?: string;
  taskCode?: string;
  ownerId?: string;
  status?: '전체' | Exclude<LogStatus, '진행중'>;
  startDate?: string;
  endDate?: string;
}

export interface MachineViewRow {
  id: string;
  hostname: string;
  ipAddress: string;
  departmentId: string;
  departmentName: string;
  username: string;
  editableAlias: string;
  agentVersion: string;
  status: MachineStatus;
  lastSeenAt: string;
}
