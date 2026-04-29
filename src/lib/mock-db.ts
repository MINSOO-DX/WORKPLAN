import { hashPassword, verifyPassword } from '@/lib/auth/password';
import {
  addDays,
  addHours,
  between,
  endOfDay,
  endOfMonth,
  endOfWeek,
  endOfYear,
  formatDateInput,
  formatDateTime,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from '@/lib/utils/date';
import { clampRate } from '@/lib/utils/format';
import type {
  AchievementCardMetric,
  ActiveState,
  AppUser,
  CompletionDonutDatum,
  Department,
  DocumentRef,
  DxLogDetail,
  DxLogRow,
  DxViewFilters,
  JobStatusSummary,
  Machine,
  MachineViewRow,
  OperationLinePoint,
  PerformanceBarPoint,
  SessionUser,
  SubTask,
  SubTaskViewRow,
  SuccessFailurePoint,
  TaskDetailItem,
  TaskDetailSummaryRow,
  TaskGroup,
  TaskGroupViewRow,
  TaskItem,
  TaskListSummaryRow,
  TaskLog,
  TaskMainRow,
  TaskStatus,
  TrendMetric,
  RecentSubjectPoint,
  RpaUsageRow,
} from '@/types/domain';

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));

const now = new Date();
const today = formatDateInput(now);
const yesterday = formatDateInput(addDays(now, -1));
const twoDaysAgo = formatDateInput(addDays(now, -2));
const lastWeek = formatDateInput(addDays(now, -7));
const lastMonth = formatDateInput(addDays(now, -30));

const departments: Department[] = [
  { id: 'dep-admin', code: 'ADM', name: '관리자' },
  { id: 'dep-plan', code: 'PLN', name: '기획팀' },
  { id: 'dep-quality', code: 'QAT', name: '품질팀' },
  { id: 'dep-rpa', code: 'RPA', name: '자동화팀' },
];

const userSeeds = [
  { id: 'u1', username: 'dxadmin', name: '관리자', role: '관리자', departmentId: 'dep-admin', password: 'Admin!123' },
  { id: 'u2', username: 'jongmu', name: '김종무', role: '담당자', departmentId: 'dep-plan', password: 'Worker!123' },
  { id: 'u3', username: 'eunha', name: '황은하', role: '담당자', departmentId: 'dep-quality', password: 'Worker!123' },
  { id: 'u4', username: 'insa', name: '박인사', role: '담당자', departmentId: 'dep-rpa', password: 'Worker!123' },
  { id: 'u5', username: 'geuntae', name: '임근태', role: '담당자', departmentId: 'dep-plan', password: 'Worker!123' },
  { id: 'u6', username: 'gamagam', name: '강마감', role: '담당자', departmentId: 'dep-admin', password: 'Worker!123' },
] as const;

const users: AppUser[] = userSeeds.map((user) => ({
  id: user.id,
  username: user.username,
  name: user.name,
  role: user.role,
  departmentId: user.departmentId,
  passwordHash: hashPassword(user.password),
}));

const documents: DocumentRef[] = [
  {
    id: 'doc-1',
    number: 'GW-2025-00081',
    title: '일일 자금마감 승인서',
    drafter: '관리자',
    approvedAt: formatDateTime(addHours(startOfDay(now), 10)),
    url: 'https://groupware.example.com/docs/GW-2025-00081',
  },
  {
    id: 'doc-2',
    number: 'GW-2025-00082',
    title: '급여 지급 검수 결과서',
    drafter: '박인사',
    approvedAt: formatDateTime(addHours(startOfDay(now), 11)),
    url: 'https://groupware.example.com/docs/GW-2025-00082',
  },
  {
    id: 'doc-3',
    number: 'GW-2025-00077',
    title: '주간 품질 리포트 결재',
    drafter: '황은하',
    approvedAt: formatDateTime(addDays(addHours(startOfDay(now), 14), -1)),
    url: 'https://groupware.example.com/docs/GW-2025-00077',
  },
  {
    id: 'doc-4',
    number: 'GW-2025-00074',
    title: '서버 상태 점검 보고서',
    drafter: '임근태',
    approvedAt: formatDateTime(addDays(addHours(startOfDay(now), 16), -2)),
    url: 'https://groupware.example.com/docs/GW-2025-00074',
  },
  {
    id: 'doc-5',
    number: 'GW-2025-00069',
    title: '세금계산서 발행 완료 보고',
    drafter: '강마감',
    approvedAt: formatDateTime(addDays(addHours(startOfDay(now), 15), -6)),
    url: 'https://groupware.example.com/docs/GW-2025-00069',
  },
];

function seedTaskGroups(): TaskGroup[] {
  return [
    {
      id: 'g1',
      name: '자금 일일 마감',
      type: '업무그룹',
      creatorId: 'u1',
      ownerId: 'u2',
      departmentId: 'dep-admin',
      period: '매일',
      startDate: lastMonth,
      endDate: formatDateInput(addDays(now, 180)),
      plannedHours: 2,
      status: '진행중',
      active: '활성화',
      subtasks: [
        {
          id: 's1',
          name: '계좌 잔액 대사',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u3',
          period: '매일',
          startDate: lastMonth,
          endDate: formatDateInput(addDays(now, 180)),
          plannedHours: 2,
          status: '진행중',
          active: '활성화',
        },
        {
          id: 's2',
          name: '전표 업로드',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u2',
          period: '매일',
          startDate: lastMonth,
          endDate: formatDateInput(addDays(now, 180)),
          plannedHours: 1,
          status: '완료',
          active: '활성화',
        },
      ],
    },
    {
      id: 'g2',
      name: '급여 지급 검수',
      type: '업무그룹',
      creatorId: 'u1',
      ownerId: 'u4',
      departmentId: 'dep-plan',
      period: '매월',
      startDate: formatDateInput(addDays(now, -120)),
      endDate: formatDateInput(addDays(now, 240)),
      plannedHours: 3,
      status: '대기',
      active: '활성화',
      subtasks: [
        {
          id: 's3',
          name: '지급 파일 생성',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u4',
          period: '매월',
          startDate: formatDateInput(addDays(now, -120)),
          endDate: formatDateInput(addDays(now, 240)),
          plannedHours: 2,
          status: '대기',
          active: '활성화',
        },
        {
          id: 's4',
          name: '지급 승인 문서 확인',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u6',
          period: '매월',
          startDate: formatDateInput(addDays(now, -120)),
          endDate: formatDateInput(addDays(now, 240)),
          plannedHours: 1,
          status: '진행중',
          active: '활성화',
        },
      ],
    },
    {
      id: 'g3',
      name: '품질 리포트 취합',
      type: '업무그룹',
      creatorId: 'u2',
      ownerId: 'u3',
      departmentId: 'dep-quality',
      period: '매주',
      startDate: formatDateInput(addDays(now, -90)),
      endDate: formatDateInput(addDays(now, 120)),
      plannedHours: 2,
      status: '진행중',
      active: '활성화',
      subtasks: [
        {
          id: 's5',
          name: '이슈 리스트 취합',
          type: '하위 업무',
          creatorId: 'u2',
          ownerId: 'u3',
          period: '매주',
          startDate: formatDateInput(addDays(now, -90)),
          endDate: formatDateInput(addDays(now, 120)),
          plannedHours: 1,
          status: '완료',
          active: '활성화',
        },
        {
          id: 's6',
          name: 'QA 보고서 승인',
          type: '하위 업무',
          creatorId: 'u2',
          ownerId: 'u1',
          period: '매주',
          startDate: formatDateInput(addDays(now, -90)),
          endDate: formatDateInput(addDays(now, 120)),
          plannedHours: 1,
          status: '대기',
          active: '활성화',
        },
      ],
    },
    {
      id: 'g4',
      name: '서버 상태 수집',
      type: '업무그룹',
      creatorId: 'u1',
      ownerId: 'u5',
      departmentId: 'dep-rpa',
      period: '매일',
      startDate: formatDateInput(addDays(now, -60)),
      endDate: formatDateInput(addDays(now, 180)),
      plannedHours: 1,
      status: '진행중',
      active: '활성화',
      subtasks: [
        {
          id: 's7',
          name: '서버 모니터링 수집',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u5',
          period: '매일',
          startDate: formatDateInput(addDays(now, -60)),
          endDate: formatDateInput(addDays(now, 180)),
          plannedHours: 1,
          status: '완료',
          active: '활성화',
        },
        {
          id: 's8',
          name: '알림 리포트 작성',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u4',
          period: '매일',
          startDate: formatDateInput(addDays(now, -60)),
          endDate: formatDateInput(addDays(now, 180)),
          plannedHours: 1,
          status: '대기',
          active: '활성화',
        },
      ],
    },
    {
      id: 'g5',
      name: '세금계산서 발행',
      type: '업무그룹',
      creatorId: 'u1',
      ownerId: 'u6',
      departmentId: 'dep-plan',
      period: '매주',
      startDate: formatDateInput(addDays(now, -70)),
      endDate: formatDateInput(addDays(now, 150)),
      plannedHours: 2,
      status: '완료',
      active: '활성화',
      subtasks: [
        {
          id: 's9',
          name: '매출자료 집계',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u6',
          period: '매주',
          startDate: formatDateInput(addDays(now, -70)),
          endDate: formatDateInput(addDays(now, 150)),
          plannedHours: 1,
          status: '완료',
          active: '활성화',
        },
        {
          id: 's10',
          name: '세금계산서 발행',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u2',
          period: '매주',
          startDate: formatDateInput(addDays(now, -70)),
          endDate: formatDateInput(addDays(now, 150)),
          plannedHours: 1,
          status: '완료',
          active: '활성화',
        },
      ],
    },
    {
      id: 'g6',
      name: '월간 배치 점검',
      type: '업무그룹',
      creatorId: 'u1',
      ownerId: 'u1',
      departmentId: 'dep-rpa',
      period: '매월',
      startDate: formatDateInput(addDays(now, -150)),
      endDate: formatDateInput(addDays(now, 240)),
      plannedHours: 2,
      status: '진행중',
      active: '활성화',
      subtasks: [
        {
          id: 's11',
          name: '배치 결과 검수',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u1',
          period: '매월',
          startDate: formatDateInput(addDays(now, -150)),
          endDate: formatDateInput(addDays(now, 240)),
          plannedHours: 1,
          status: '진행중',
          active: '활성화',
        },
        {
          id: 's12',
          name: '장애 요약 공유',
          type: '하위 업무',
          creatorId: 'u1',
          ownerId: 'u5',
          period: '매월',
          startDate: formatDateInput(addDays(now, -150)),
          endDate: formatDateInput(addDays(now, 240)),
          plannedHours: 1,
          status: '대기',
          active: '활성화',
        },
      ],
    },
  ];
}

function getGroupById(groupId: string) {
  const group = taskGroups.find((item) => item.id === groupId);
  if (!group) throw new Error(`TaskGroup ${groupId} not found`);
  return group;
}

function getSubTaskById(groupId: string, subtaskId: string) {
  const group = getGroupById(groupId);
  const subtask = group.subtasks.find((item) => item.id === subtaskId);
  if (!subtask) throw new Error(`SubTask ${subtaskId} not found`);
  return subtask;
}

function getUserById(userId: string) {
  const user = users.find((item) => item.id === userId);
  if (!user) throw new Error(`User ${userId} not found`);
  return user;
}

function getDepartmentById(departmentId: string) {
  const department = departments.find((item) => item.id === departmentId);
  if (!department) throw new Error(`Department ${departmentId} not found`);
  return department;
}

function getDocumentById(documentId?: string) {
  if (!documentId) return undefined;
  return documents.find((item) => item.id === documentId);
}

function groupCode(groupId: string) {
  const mapping: Record<string, string> = {
    g1: 'FIN-001',
    g2: 'PAY-201',
    g3: 'QA-110',
    g4: 'OPS-310',
    g5: 'TAX-410',
    g6: 'BAT-510',
  };
  return mapping[groupId] || `TASK-${groupId.toUpperCase()}`;
}

function seedTaskItems(): TaskItem[] {
  const descriptors: Array<{
    id: string;
    groupId: string;
    subtaskId: string;
    assignedDate: string;
    status: TaskStatus;
    startHour?: number;
    durationMinutes?: number;
    relatedDocumentId?: string;
  }> = [
    { id: 'ti1', groupId: 'g1', subtaskId: 's1', assignedDate: today, status: '진행중', startHour: 9 },
    { id: 'ti2', groupId: 'g1', subtaskId: 's2', assignedDate: today, status: '완료', startHour: 8, durationMinutes: 72, relatedDocumentId: 'doc-1' },
    { id: 'ti3', groupId: 'g3', subtaskId: 's5', assignedDate: today, status: '완료', startHour: 10, durationMinutes: 48, relatedDocumentId: 'doc-3' },
    { id: 'ti4', groupId: 'g4', subtaskId: 's7', assignedDate: today, status: '완료', startHour: 7, durationMinutes: 40, relatedDocumentId: 'doc-4' },
    { id: 'ti5', groupId: 'g4', subtaskId: 's8', assignedDate: today, status: '대기' },
    { id: 'ti6', groupId: 'g6', subtaskId: 's11', assignedDate: today, status: '진행중', startHour: 11 },
    { id: 'ti7', groupId: 'g2', subtaskId: 's4', assignedDate: today, status: '대기' },
    { id: 'ti8', groupId: 'g5', subtaskId: 's9', assignedDate: yesterday, status: '완료', startHour: 9, durationMinutes: 56, relatedDocumentId: 'doc-5' },
    { id: 'ti9', groupId: 'g5', subtaskId: 's10', assignedDate: yesterday, status: '완료', startHour: 10, durationMinutes: 50, relatedDocumentId: 'doc-5' },
    { id: 'ti10', groupId: 'g3', subtaskId: 's6', assignedDate: yesterday, status: '실패', startHour: 16, durationMinutes: 35 },
    { id: 'ti11', groupId: 'g2', subtaskId: 's3', assignedDate: twoDaysAgo, status: '완료', startHour: 13, durationMinutes: 95, relatedDocumentId: 'doc-2' },
    { id: 'ti12', groupId: 'g4', subtaskId: 's7', assignedDate: twoDaysAgo, status: '완료', startHour: 8, durationMinutes: 30 },
    { id: 'ti13', groupId: 'g1', subtaskId: 's1', assignedDate: lastWeek, status: '완료', startHour: 9, durationMinutes: 62 },
    { id: 'ti14', groupId: 'g6', subtaskId: 's12', assignedDate: lastWeek, status: '대기' },
    { id: 'ti15', groupId: 'g2', subtaskId: 's3', assignedDate: lastMonth, status: '완료', startHour: 15, durationMinutes: 80, relatedDocumentId: 'doc-2' },
    { id: 'ti16', groupId: 'g3', subtaskId: 's5', assignedDate: lastMonth, status: '완료', startHour: 11, durationMinutes: 44 },
  ];

  return descriptors.map((descriptor) => {
    const group = getGroupById(descriptor.groupId);
    const subtask = getSubTaskById(descriptor.groupId, descriptor.subtaskId);
    const creatorId = subtask.creatorId;
    const baseDate = new Date(`${descriptor.assignedDate}T00:00:00`);
    const startTime = descriptor.startHour !== undefined ? formatDateTime(addHours(baseDate, descriptor.startHour)) : undefined;
    const endTime = descriptor.durationMinutes && startTime
      ? formatDateTime(new Date(new Date(startTime.replace(' ', 'T')).getTime() + descriptor.durationMinutes * 60 * 1000))
      : undefined;

    return {
      id: descriptor.id,
      groupId: descriptor.groupId,
      subtaskId: descriptor.subtaskId,
      assignedDate: descriptor.assignedDate,
      departmentId: group.departmentId,
      creatorId,
      ownerId: subtask.ownerId,
      period: subtask.period,
      plannedHours: subtask.plannedHours,
      status: descriptor.status,
      startTime,
      endTime,
      relatedDocumentId: descriptor.relatedDocumentId,
    } satisfies TaskItem;
  });
}

function buildLogLines(taskName: string, ok: boolean): TaskLog['logLines'] {
  return [
    { at: formatDateTime(addHours(startOfDay(now), 9)), level: 'INFO', message: `${taskName} 프로세스 초기화` },
    { at: formatDateTime(addHours(startOfDay(now), 9)), level: 'INFO', message: '환경 변수 및 실행 계정 검증 완료' },
    { at: formatDateTime(addHours(startOfDay(now), 10)), level: 'INFO', message: '업무 대상 데이터 수집 시작' },
    { at: formatDateTime(addHours(startOfDay(now), 10)), level: ok ? 'INFO' : 'WARN', message: ok ? '대상 데이터 수집 성공' : '일부 응답 지연 발생' },
    { at: formatDateTime(addHours(startOfDay(now), 10)), level: ok ? 'INFO' : 'ERROR', message: ok ? '결과 파일 저장 완료' : '검증 단계에서 예외 발생' },
    { at: formatDateTime(addHours(startOfDay(now), 11)), level: ok ? 'INFO' : 'ERROR', message: ok ? '후속 알림 전송 완료' : '작업 실패 및 재시도 필요' },
  ];
}

function makeLog(options: {
  id: string;
  taskItemId?: string;
  taskCode: string;
  taskName: string;
  departmentId: string;
  machineId: string;
  userId: string;
  startedAt: Date;
  durationSeconds: number;
  status: '성공' | '실패';
  successCount: number;
  failureCount: number;
}): TaskLog {
  return {
    id: options.id,
    taskItemId: options.taskItemId,
    taskCode: options.taskCode,
    taskName: options.taskName,
    departmentId: options.departmentId,
    machineId: options.machineId,
    userId: options.userId,
    startedAt: formatDateTime(options.startedAt),
    endedAt: formatDateTime(new Date(options.startedAt.getTime() + options.durationSeconds * 1000)),
    durationSeconds: options.durationSeconds,
    status: options.status,
    successCount: options.successCount,
    failureCount: options.failureCount,
    logLines: buildLogLines(options.taskName, options.status === '성공'),
  };
}

function seedMachines(): Machine[] {
  return [
    {
      id: 'm1',
      hostname: 'DX-WS-01',
      ipAddress: '10.10.10.11',
      departmentId: 'dep-admin',
      username: 'dxadmin',
      editableAlias: '운영관리 PC',
      agentVersion: '2.4.1',
      status: '온라인',
      lastSeenAt: formatDateTime(addHours(now, -1)),
    },
    {
      id: 'm2',
      hostname: 'PLN-BOT-01',
      ipAddress: '10.10.20.21',
      departmentId: 'dep-plan',
      username: 'jongmu',
      editableAlias: '기획팀 배치봇',
      agentVersion: '2.4.1',
      status: '온라인',
      lastSeenAt: formatDateTime(addHours(now, -2)),
    },
    {
      id: 'm3',
      hostname: 'QA-VM-02',
      ipAddress: '10.10.30.13',
      departmentId: 'dep-quality',
      username: 'eunha',
      editableAlias: '품질리포트 VM',
      agentVersion: '2.3.9',
      status: '온라인',
      lastSeenAt: formatDateTime(addHours(now, -1)),
    },
    {
      id: 'm4',
      hostname: 'RPA-SRV-01',
      ipAddress: '10.10.40.51',
      departmentId: 'dep-rpa',
      username: 'insa',
      editableAlias: 'RPA 운영 서버',
      agentVersion: '2.4.1',
      status: '온라인',
      lastSeenAt: formatDateTime(addHours(now, -1)),
    },
    {
      id: 'm5',
      hostname: 'RPA-SRV-02',
      ipAddress: '10.10.40.52',
      departmentId: 'dep-rpa',
      username: 'geuntae',
      editableAlias: '모니터링 수집 노드',
      agentVersion: '2.4.0',
      status: '점검중',
      lastSeenAt: formatDateTime(addHours(now, -6)),
    },
    {
      id: 'm6',
      hostname: 'ACC-VM-03',
      ipAddress: '10.10.50.77',
      departmentId: 'dep-plan',
      username: 'gamagam',
      editableAlias: '세금계산서 발행기',
      agentVersion: '2.4.1',
      status: '오프라인',
      lastSeenAt: formatDateTime(addDays(now, -1)),
    },
  ];
}

function seedLogs(): TaskLog[] {
  const sources = [
    { id: 'log1', taskItemId: 'ti2', code: 'FIN-001', name: '전표 업로드', dep: 'dep-admin', machine: 'm1', user: 'u2', start: addHours(startOfDay(now), 8), duration: 4300, status: '성공' as const, success: 8, failure: 0 },
    { id: 'log2', taskItemId: 'ti1', code: 'FIN-001', name: '계좌 잔액 대사', dep: 'dep-quality', machine: 'm3', user: 'u3', start: addHours(startOfDay(now), 9), duration: 2800, status: '성공' as const, success: 6, failure: 0 },
    { id: 'log3', taskItemId: 'ti3', code: 'QA-110', name: '이슈 리스트 취합', dep: 'dep-quality', machine: 'm3', user: 'u3', start: addHours(startOfDay(now), 10), duration: 2100, status: '성공' as const, success: 5, failure: 0 },
    { id: 'log4', taskItemId: 'ti4', code: 'OPS-310', name: '서버 모니터링 수집', dep: 'dep-rpa', machine: 'm5', user: 'u5', start: addHours(startOfDay(now), 7), duration: 1800, status: '성공' as const, success: 10, failure: 0 },
    { id: 'log5', taskItemId: 'ti10', code: 'QA-110', name: 'QA 보고서 승인', dep: 'dep-quality', machine: 'm1', user: 'u1', start: addDays(addHours(startOfDay(now), 16), -1), duration: 2000, status: '실패' as const, success: 2, failure: 3 },
    { id: 'log6', taskItemId: 'ti11', code: 'PAY-201', name: '지급 파일 생성', dep: 'dep-plan', machine: 'm4', user: 'u4', start: addDays(addHours(startOfDay(now), 13), -2), duration: 5400, status: '성공' as const, success: 9, failure: 0 },
    { id: 'log7', taskItemId: 'ti8', code: 'TAX-410', name: '매출자료 집계', dep: 'dep-plan', machine: 'm6', user: 'u6', start: addDays(addHours(startOfDay(now), 9), -1), duration: 3200, status: '성공' as const, success: 7, failure: 0 },
    { id: 'log8', taskItemId: 'ti9', code: 'TAX-410', name: '세금계산서 발행', dep: 'dep-plan', machine: 'm2', user: 'u2', start: addDays(addHours(startOfDay(now), 10), -1), duration: 2600, status: '성공' as const, success: 6, failure: 0 },
    { id: 'log9', taskItemId: 'ti12', code: 'OPS-310', name: '서버 모니터링 수집', dep: 'dep-rpa', machine: 'm4', user: 'u5', start: addDays(addHours(startOfDay(now), 8), -2), duration: 1600, status: '성공' as const, success: 8, failure: 0 },
    { id: 'log10', taskItemId: 'ti13', code: 'FIN-001', name: '계좌 잔액 대사', dep: 'dep-quality', machine: 'm3', user: 'u3', start: addDays(addHours(startOfDay(now), 9), -7), duration: 3700, status: '성공' as const, success: 7, failure: 1 },
    { id: 'log11', taskItemId: 'ti15', code: 'PAY-201', name: '지급 파일 생성', dep: 'dep-plan', machine: 'm4', user: 'u4', start: addDays(addHours(startOfDay(now), 15), -30), duration: 5200, status: '성공' as const, success: 8, failure: 0 },
    { id: 'log12', taskItemId: 'ti16', code: 'QA-110', name: '이슈 리스트 취합', dep: 'dep-quality', machine: 'm3', user: 'u3', start: addDays(addHours(startOfDay(now), 11), -30), duration: 1900, status: '성공' as const, success: 4, failure: 0 },
  ];

  return sources.map((item) =>
    makeLog({
      id: item.id,
      taskItemId: item.taskItemId,
      taskCode: item.code,
      taskName: item.name,
      departmentId: item.dep,
      machineId: item.machine,
      userId: item.user,
      startedAt: item.start,
      durationSeconds: item.duration,
      status: item.status,
      successCount: item.success,
      failureCount: item.failure,
    }),
  );
}

let taskGroups: TaskGroup[] = seedTaskGroups();
let taskItems: TaskItem[] = seedTaskItems();
let machines: Machine[] = seedMachines();
let taskLogs: TaskLog[] = seedLogs();

function resolveTaskMainRow(item: TaskItem): TaskMainRow {
  const group = getGroupById(item.groupId);
  const subtask = getSubTaskById(item.groupId, item.subtaskId);
  return {
    id: item.id,
    groupName: group.name,
    subtaskName: subtask.name,
    kind: subtask.type,
    creatorName: getUserById(item.creatorId).name,
    ownerName: getUserById(item.ownerId).name,
    period: item.period,
    startTime: item.startTime,
    endTime: item.endTime,
    plannedHours: item.plannedHours,
    status: item.status,
    relatedDocument: getDocumentById(item.relatedDocumentId),
  };
}

function resolveSubTaskViewRow(groupId: string, subtask: SubTask): SubTaskViewRow {
  return {
    id: subtask.id,
    name: subtask.name,
    type: subtask.type,
    creatorId: subtask.creatorId,
    creatorName: getUserById(subtask.creatorId).name,
    ownerId: subtask.ownerId,
    ownerName: getUserById(subtask.ownerId).name,
    period: subtask.period,
    startDate: subtask.startDate,
    endDate: subtask.endDate,
    plannedHours: subtask.plannedHours,
    status: subtask.status,
    active: subtask.active,
  };
}

function resolveTaskGroupView(group: TaskGroup): TaskGroupViewRow {
  return {
    id: group.id,
    name: group.name,
    type: group.type,
    departmentId: group.departmentId,
    departmentName: getDepartmentById(group.departmentId).name,
    creatorId: group.creatorId,
    creatorName: getUserById(group.creatorId).name,
    ownerId: group.ownerId,
    ownerName: getUserById(group.ownerId).name,
    period: group.period,
    startDate: group.startDate,
    endDate: group.endDate,
    plannedHours: group.plannedHours,
    status: group.status,
    active: group.active,
    subtasks: group.subtasks.map((subtask) => resolveSubTaskViewRow(group.id, subtask)),
  };
}

function resolveTaskDetailItem(item: TaskItem): TaskDetailItem {
  const group = getGroupById(item.groupId);
  const subtask = getSubTaskById(item.groupId, item.subtaskId);
  return {
    id: item.id,
    groupName: group.name,
    subtaskName: subtask.name,
    creatorName: getUserById(item.creatorId).name,
    ownerName: getUserById(item.ownerId).name,
    period: item.period,
    assignedDate: item.assignedDate,
    startTime: item.startTime,
    endTime: item.endTime,
    status: item.status,
    relatedDocument: getDocumentById(item.relatedDocumentId),
  };
}

function resolveDxLogRow(log: TaskLog): DxLogRow {
  return {
    id: log.id,
    taskCode: log.taskCode,
    taskName: log.taskName,
    departmentName: getDepartmentById(log.departmentId).name,
    userName: getUserById(log.userId).name,
    machineName: machines.find((item) => item.id === log.machineId)?.editableAlias || log.machineId,
    startedAt: log.startedAt,
    endedAt: log.endedAt,
    durationSeconds: log.durationSeconds,
    status: log.status,
    successCount: log.successCount,
    failureCount: log.failureCount,
  };
}

function countStatus(items: TaskItem[], status: TaskStatus) {
  return items.filter((item) => item.status === status).length;
}

function computeRate(completed: number, total: number) {
  if (total === 0) return 0;
  return clampRate((completed / total) * 100);
}

export function getDepartments() {
  return clone(departments);
}

export function getUsers() {
  return clone(
    users.map(({ passwordHash: _passwordHash, ...user }) => ({
      ...user,
    })),
  );
}

export function authenticate(username: string, password: string): SessionUser | null {
  const user = users.find((item) => item.username === username);
  if (!user) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;

  return {
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    departmentId: user.departmentId,
  };
}

export function getSessionUserById(userId: string): SessionUser | null {
  const user = users.find((item) => item.id === userId);
  if (!user) return null;
  return {
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    departmentId: user.departmentId,
  };
}

function filterLogsByWindow(start: Date, end: Date) {
  return taskLogs.filter((log) => {
    const time = new Date(log.startedAt.replace(' ', 'T')).getTime();
    return time >= start.getTime() && time <= end.getTime();
  });
}

function makeTrendMetric(key: TrendMetric['key'], title: string, logs: TaskLog[]): TrendMetric {
  const success = logs.reduce((sum, log) => sum + log.successCount, 0);
  const failure = logs.reduce((sum, log) => sum + log.failureCount, 0);
  const total = success + failure;
  return {
    key,
    title,
    success,
    failure,
    rate: total === 0 ? 0 : clampRate((success / total) * 100),
  };
}

export function getDashboardHomeData() {
  const trendMetrics: TrendMetric[] = [
    makeTrendMetric('daily', 'Daily Trend', filterLogsByWindow(startOfDay(now), endOfDay(now))),
    makeTrendMetric('weekly', 'Weekly Trend', filterLogsByWindow(startOfWeek(now), endOfWeek(now))),
    makeTrendMetric('monthly', 'Monthly Trend', filterLogsByWindow(startOfMonth(now), endOfMonth(now))),
    makeTrendMetric('yearly', 'Yearly Trend', filterLogsByWindow(startOfYear(now), endOfYear(now))),
  ];

  const todayItems = taskItems.filter((item) => item.assignedDate === today);
  const jobStatus: JobStatusSummary = {
    total: todayItems.length,
    running: countStatus(todayItems, '진행중'),
    success: countStatus(todayItems, '완료'),
    failure: countStatus(todayItems, '실패'),
    pending: countStatus(todayItems, '대기'),
  };

  const recentSubjects: RecentSubjectPoint[] = taskLogs
    .slice()
    .sort((a, b) => new Date(a.startedAt.replace(' ', 'T')).getTime() - new Date(b.startedAt.replace(' ', 'T')).getTime())
    .slice(-10)
    .map((log) => ({
      label: log.taskCode,
      success: log.successCount,
      failure: log.failureCount,
      duration: Math.round(log.durationSeconds / 60),
    }));

  const usageMap = new Map<string, RpaUsageRow>();
  for (const log of taskLogs) {
    const user = getUserById(log.userId);
    const departmentName = getDepartmentById(user.departmentId).name;
    const current = usageMap.get(log.userId) || {
      userId: user.id,
      userName: user.name,
      departmentName,
      runCount: 0,
      totalHours: 0,
      successRate: 0,
      avgDurationMinutes: 0,
    };

    current.runCount += 1;
    current.totalHours += log.durationSeconds / 3600;
    current.successRate += log.status === '성공' ? 1 : 0;
    current.avgDurationMinutes += log.durationSeconds / 60;
    usageMap.set(log.userId, current);
  }

  const usageRows = Array.from(usageMap.values())
    .map((row) => ({
      ...row,
      totalHours: Number(row.totalHours.toFixed(1)),
      successRate: computeRate(row.successRate, row.runCount),
      avgDurationMinutes: Number((row.avgDurationMinutes / row.runCount).toFixed(1)),
    }))
    .sort((a, b) => b.runCount - a.runCount);

  return clone({ trendMetrics, jobStatus, recentSubjects, usageRows });
}

function getItemsInRange(startDate: string, endDate: string) {
  return taskItems.filter((item) => between(`${item.assignedDate}T00:00:00`, startDate, endDate));
}

function makeAchievementCard(title: string, key: AchievementCardMetric['id'], startDate: string, endDate: string, period: AchievementCardMetric['period']): AchievementCardMetric {
  const items = getItemsInRange(startDate, endDate);
  const success = countStatus(items, '완료');
  const failure = countStatus(items, '실패') + countStatus(items, '대기');
  const rate = computeRate(success, items.length || 1);
  const statusLabel = rate >= 80 ? '가동중' : rate >= 60 ? '주의' : '점검';
  return {
    id: key,
    title,
    rate,
    statusLabel,
    period,
    startDate,
    endDate,
    success,
    failure,
  };
}

export function getWorkplanMainData() {
  const achievementCards: AchievementCardMetric[] = [
    makeAchievementCard('Daily 달성률', 'daily', formatDateInput(startOfDay(now)), formatDateInput(endOfDay(now)), '매일'),
    makeAchievementCard('Weekly 달성률', 'weekly', formatDateInput(startOfWeek(now)), formatDateInput(endOfWeek(now)), '매주'),
    makeAchievementCard('Monthly 달성률', 'monthly', formatDateInput(startOfMonth(now)), formatDateInput(endOfMonth(now)), '매월'),
    makeAchievementCard('Yearly 달성률', 'yearly', formatDateInput(startOfYear(now)), formatDateInput(endOfYear(now)), '매년'),
  ];

  const hourLabels = [10, 11, 12, 13, 14];
  type OperationKey = Exclude<keyof OperationLinePoint, 'label'>;
  const operationMap = new Map<string, OperationLinePoint>();
  hourLabels.forEach((hour) => {
    const label = `${String(hour).padStart(2, '0')}:00`;
    operationMap.set(label, { label, 관리자: 0, 기획팀: 0, 품질팀: 0, 자동화팀: 0 });
  });

  for (const log of taskLogs) {
    const date = new Date(log.startedAt.replace(' ', 'T'));
    const hour = date.getHours();
    if (!hourLabels.includes(hour)) continue;
    const label = `${String(hour).padStart(2, '0')}:00`;
    const row = operationMap.get(label);
    if (!row) continue;
    const departmentName = getDepartmentById(log.departmentId).name as OperationKey;
    row[departmentName] += Math.round(log.durationSeconds / 60);
  }

  const recentOperation = Array.from(operationMap.values());

  const currentMonthItems = getItemsInRange(formatDateInput(startOfMonth(now)), formatDateInput(endOfMonth(now)));
  const completionDonut: CompletionDonutDatum[] = departments.map((department) => ({
    department: department.name,
    value: currentMonthItems.filter((item) => item.departmentId === department.id && item.status === '완료').length,
  }));

  const successFailure = ['1주차', '2주차', '3주차', '4주차', '5주차'].map((label, index) => {
    const start = addDays(startOfMonth(now), index * 6);
    const end = addDays(start, 5);
    const logs = filterLogsByWindow(start, end);
    return {
      label,
      success: logs.reduce((sum, log) => sum + log.successCount, 0),
      failure: logs.reduce((sum, log) => sum + log.failureCount, 0),
    } satisfies SuccessFailurePoint;
  });

  const performanceBar: PerformanceBarPoint[] = departments.map((department) => {
    const items = currentMonthItems.filter((item) => item.departmentId === department.id);
    return {
      department: department.name,
      planned: items.length,
      completed: items.filter((item) => item.status === '완료').length,
    };
  });

  const taskList: TaskListSummaryRow[] = taskGroups
    .slice(0, 8)
    .map((group) => ({
      id: group.id,
      taskName: group.name,
      creatorName: getUserById(group.creatorId).name,
      ownerName: getUserById(group.ownerId).name,
      period: group.period,
      active: group.active,
    }));

  return clone({ achievementCards, recentOperation, completionDonut, successFailure, performanceBar, taskList });
}

export function getTaskMainRows(userId: string) {
  const rows = taskItems.filter((item) => item.ownerId === userId && item.assignedDate === today).map(resolveTaskMainRow);
  return clone(rows);
}

export function getDocuments() {
  return clone(documents);
}

function upsertTaskLogFromTaskItem(item: TaskItem) {
  const group = getGroupById(item.groupId);
  const subtask = getSubTaskById(item.groupId, item.subtaskId);
  const existing = taskLogs.find((log) => log.taskItemId === item.id);
  const machineId = machines.find((machine) => machine.username === getUserById(item.ownerId).username)?.id || 'm1';
  const startedAt = item.startTime ? new Date(item.startTime.replace(' ', 'T')) : new Date(`${item.assignedDate}T09:00:00`);
  const endedAt = item.endTime ? new Date(item.endTime.replace(' ', 'T')) : new Date();
  const durationSeconds = Math.max(60, Math.round((endedAt.getTime() - startedAt.getTime()) / 1000));
  const newLog = makeLog({
    id: existing?.id || `log-live-${Date.now()}`,
    taskItemId: item.id,
    taskCode: groupCode(group.id),
    taskName: subtask.name,
    departmentId: group.departmentId,
    machineId,
    userId: item.ownerId,
    startedAt,
    durationSeconds,
    status: item.status === '실패' ? '실패' : '성공',
    successCount: item.status === '완료' ? 5 : 1,
    failureCount: item.status === '실패' ? 2 : 0,
  });

  if (existing) {
    taskLogs = taskLogs.map((log) => (log.id === existing.id ? newLog : log));
  } else {
    taskLogs.unshift(newLog);
  }
}

export function startTaskItem(taskItemId: string) {
  const item = taskItems.find((task) => task.id === taskItemId);
  if (!item) return null;
  if (!item.startTime) {
    item.startTime = formatDateTime(new Date());
  }
  item.status = '진행중';
  return clone(resolveTaskMainRow(item));
}

export function completeTaskItem(taskItemId: string) {
  const item = taskItems.find((task) => task.id === taskItemId);
  if (!item) return null;
  if (!item.startTime) {
    item.startTime = formatDateTime(new Date(Date.now() - 30 * 60 * 1000));
  }
  item.endTime = formatDateTime(new Date());
  item.status = '완료';
  upsertTaskLogFromTaskItem(item);
  return clone(resolveTaskMainRow(item));
}

export function mapDocumentToTaskItem(taskItemId: string, documentId: string) {
  const item = taskItems.find((task) => task.id === taskItemId);
  if (!item) return null;
  item.relatedDocumentId = documentId;
  return clone(resolveTaskMainRow(item));
}

export function getTaskGroupsView() {
  return clone(taskGroups.map(resolveTaskGroupView));
}

export function createTaskGroup(input: {
  name: string;
  creatorId: string;
  ownerId: string;
  departmentId: string;
  period: TaskGroup['period'];
  startDate: string;
  endDate: string;
  plannedHours: number;
  status: TaskGroup['status'];
  active: ActiveState;
}) {
  const newGroup: TaskGroup = {
    id: `g${Date.now()}`,
    name: input.name,
    type: '업무그룹',
    creatorId: input.creatorId,
    ownerId: input.ownerId,
    departmentId: input.departmentId,
    period: input.period,
    startDate: input.startDate,
    endDate: input.endDate,
    plannedHours: input.plannedHours,
    status: input.status,
    active: input.active,
    subtasks: [],
  };

  taskGroups = [newGroup, ...taskGroups];
  return clone(resolveTaskGroupView(newGroup));
}

export function updateTaskGroup(
  groupId: string,
  input: Partial<{
    name: string;
    creatorId: string;
    ownerId: string;
    departmentId: string;
    period: TaskGroup['period'];
    startDate: string;
    endDate: string;
    plannedHours: number;
    status: TaskGroup['status'];
    active: ActiveState;
  }>,
) {
  const group = taskGroups.find((item) => item.id === groupId);
  if (!group) return null;
  Object.assign(group, input);
  return clone(resolveTaskGroupView(group));
}

export function deleteTaskGroup(groupId: string) {
  taskGroups = taskGroups.filter((item) => item.id !== groupId);
  taskItems = taskItems.filter((item) => item.groupId !== groupId);
  taskLogs = taskLogs.filter((log) => getGroupCodeFromLog(log.taskCode) !== groupId);
  return true;
}

function getGroupCodeFromLog(taskCode: string) {
  const reverseMap: Record<string, string> = {
    'FIN-001': 'g1',
    'PAY-201': 'g2',
    'QA-110': 'g3',
    'OPS-310': 'g4',
    'TAX-410': 'g5',
    'BAT-510': 'g6',
  };
  return reverseMap[taskCode] || '';
}

export function addSubTask(
  groupId: string,
  input: {
    name: string;
    creatorId: string;
    ownerId: string;
    period: SubTask['period'];
    startDate: string;
    endDate: string;
    plannedHours: number;
    status: SubTask['status'];
    active: ActiveState;
  },
) {
  const group = taskGroups.find((item) => item.id === groupId);
  if (!group) return null;
  const newSubTask: SubTask = {
    id: `s${Date.now()}`,
    name: input.name,
    type: '하위 업무',
    creatorId: input.creatorId,
    ownerId: input.ownerId,
    period: input.period,
    startDate: input.startDate,
    endDate: input.endDate,
    plannedHours: input.plannedHours,
    status: input.status,
    active: input.active,
  };
  group.subtasks.push(newSubTask);
  taskItems.unshift({
    id: `ti${Date.now()}`,
    groupId,
    subtaskId: newSubTask.id,
    assignedDate: today,
    departmentId: group.departmentId,
    creatorId: newSubTask.creatorId,
    ownerId: newSubTask.ownerId,
    period: newSubTask.period,
    plannedHours: newSubTask.plannedHours,
    status: '대기',
  });
  return clone(resolveSubTaskViewRow(groupId, newSubTask));
}

export function updateSubTask(
  groupId: string,
  subtaskId: string,
  input: Partial<{
    name: string;
    creatorId: string;
    ownerId: string;
    period: SubTask['period'];
    startDate: string;
    endDate: string;
    plannedHours: number;
    status: SubTask['status'];
    active: ActiveState;
  }>,
) {
  const group = taskGroups.find((item) => item.id === groupId);
  if (!group) return null;
  const subtask = group.subtasks.find((item) => item.id === subtaskId);
  if (!subtask) return null;
  Object.assign(subtask, input);
  taskItems = taskItems.map((item) =>
    item.subtaskId === subtaskId && item.groupId === groupId
      ? {
          ...item,
          ownerId: input.ownerId || item.ownerId,
          period: input.period || item.period,
          plannedHours: input.plannedHours || item.plannedHours,
          status: input.status || item.status,
        }
      : item,
  );
  return clone(resolveSubTaskViewRow(groupId, subtask));
}

export function deleteSubTask(groupId: string, subtaskId: string) {
  const group = taskGroups.find((item) => item.id === groupId);
  if (!group) return false;
  const removedItemIds = taskItems
    .filter((item) => item.groupId === groupId && item.subtaskId === subtaskId)
    .map((item) => item.id);
  group.subtasks = group.subtasks.filter((item) => item.id !== subtaskId);
  taskItems = taskItems.filter((item) => !(item.groupId === groupId && item.subtaskId === subtaskId));
  taskLogs = taskLogs.filter((log) => !removedItemIds.includes(log.taskItemId || ''));
  return true;
}

export function getTaskDetailData(filters: {
  startDate?: string;
  endDate?: string;
  departmentId?: string;
  ownerId?: string;
  period?: string;
}) {
  const filteredItems = taskItems.filter((item) => {
    if (filters.startDate && item.assignedDate < filters.startDate) return false;
    if (filters.endDate && item.assignedDate > filters.endDate) return false;
    if (filters.departmentId && item.departmentId !== filters.departmentId) return false;
    if (filters.ownerId && item.ownerId !== filters.ownerId) return false;
    if (filters.period && item.period !== filters.period) return false;
    return true;
  });

  const grouped = new Map<string, TaskDetailSummaryRow>();

  for (const item of filteredItems) {
    const department = getDepartmentById(item.departmentId);
    const current = grouped.get(department.id) || {
      departmentId: department.id,
      departmentName: department.name,
      totalCount: 0,
      completedCount: 0,
      completionRate: 0,
      items: [],
    };

    current.totalCount += 1;
    if (item.status === '완료') current.completedCount += 1;
    current.items.push(resolveTaskDetailItem(item));
    grouped.set(department.id, current);
  }

  const rows = Array.from(grouped.values())
    .map((row) => ({
      ...row,
      completionRate: computeRate(row.completedCount, row.totalCount),
      items: row.items.sort((a, b) => a.assignedDate.localeCompare(b.assignedDate)),
    }))
    .sort((a, b) => a.departmentName.localeCompare(b.departmentName, 'ko'));

  return clone({
    totalCount: filteredItems.length,
    rows,
  });
}

export function getDxViewData(filters: DxViewFilters) {
  const rows = taskLogs
    .filter((log) => {
      if (filters.departmentId && log.departmentId !== filters.departmentId) return false;
      if (filters.ownerId && log.userId !== filters.ownerId) return false;
      if (filters.status && filters.status !== '전체' && log.status !== filters.status) return false;
      if (filters.taskCode) {
        const query = filters.taskCode.toLowerCase();
        if (!log.taskCode.toLowerCase().includes(query) && !log.taskName.toLowerCase().includes(query)) return false;
      }
      if (filters.startDate && new Date(log.startedAt.replace(' ', 'T')).getTime() < new Date(`${filters.startDate}T00:00:00`).getTime()) return false;
      if (filters.endDate && new Date(log.startedAt.replace(' ', 'T')).getTime() > new Date(`${filters.endDate}T23:59:59`).getTime()) return false;
      return true;
    })
    .sort((a, b) => new Date(b.startedAt.replace(' ', 'T')).getTime() - new Date(a.startedAt.replace(' ', 'T')).getTime())
    .map(resolveDxLogRow);

  const successCount = rows.filter((row) => row.status === '성공').length;
  const failureCount = rows.filter((row) => row.status === '실패').length;
  const onlineMachines = machines.filter((machine) => machine.status === '온라인').length;

  return clone({
    rows,
    summary: {
      total: rows.length,
      success: successCount,
      failure: failureCount,
      onlineMachines,
      successRate: computeRate(successCount, rows.length || 1),
    },
    taskCodes: Array.from(new Set(taskLogs.map((log) => log.taskCode))),
  });
}

export function getDxLogDetail(logId: string): DxLogDetail | null {
  const log = taskLogs.find((item) => item.id === logId);
  if (!log) return null;
  return clone({
    ...resolveDxLogRow(log),
    lines: log.logLines,
  });
}

export function getMachinesView() {
  const rows: MachineViewRow[] = machines.map((machine) => ({
    id: machine.id,
    hostname: machine.hostname,
    ipAddress: machine.ipAddress,
    departmentId: machine.departmentId,
    departmentName: getDepartmentById(machine.departmentId).name,
    username: machine.username,
    editableAlias: machine.editableAlias,
    agentVersion: machine.agentVersion,
    status: machine.status,
    lastSeenAt: machine.lastSeenAt,
  }));
  return clone(rows);
}

export function updateMachine(
  machineId: string,
  input: Partial<Pick<Machine, 'editableAlias' | 'username' | 'departmentId' | 'status'>>,
) {
  const machine = machines.find((item) => item.id === machineId);
  if (!machine) return null;
  Object.assign(machine, input);
  return clone({
    id: machine.id,
    hostname: machine.hostname,
    ipAddress: machine.ipAddress,
    departmentId: machine.departmentId,
    departmentName: getDepartmentById(machine.departmentId).name,
    username: machine.username,
    editableAlias: machine.editableAlias,
    agentVersion: machine.agentVersion,
    status: machine.status,
    lastSeenAt: machine.lastSeenAt,
  } satisfies MachineViewRow);
}
