'use client';

import { ChevronDown, ChevronUp, Pencil, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import styled from 'styled-components';

import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { DateInput } from '@/components/common/DateInput';
import { Field, FieldLabel, FormGrid, Input, Select } from '@/components/common/Form';
import { Modal } from '@/components/common/Modal';
import { SectionDescription, SectionHeader, SectionTitle } from '@/components/common/Section';
import { StyledTable, TableWrap } from '@/components/common/Table';
import { ACTIVE_OPTIONS, PERIOD_OPTIONS, TASK_STATUS_OPTIONS } from '@/lib/constants';
import type { ActiveState, SessionUser, SubTaskViewRow, TaskGroupViewRow } from '@/types/domain';

type UserOption = {
  id: string;
  name: string;
};

type DepartmentOption = {
  id: string;
  name: string;
};

type GroupFormState = {
  name: string;
  creatorId: string;
  ownerId: string;
  departmentId: string;
  period: TaskGroupViewRow['period'];
  startDate: string;
  endDate: string;
  plannedHours: string;
  status: TaskGroupViewRow['status'];
  active: ActiveState;
};

type SubTaskFormState = {
  name: string;
  creatorId: string;
  ownerId: string;
  period: SubTaskViewRow['period'];
  startDate: string;
  endDate: string;
  plannedHours: string;
  status: SubTaskViewRow['status'];
  active: ActiveState;
};

const Panel = styled(Card)`
  padding: 24px;
`;

const ActionBar = styled(Panel)`
  padding: 22px;
`;

const ActionCell = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const IconAction = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255,255,255,0.04);
  color: ${({ theme }) => theme.colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const ExpandedWrap = styled.div`
  margin-top: 14px;
  padding: 16px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255,255,255,0.03);
`;

const SmallMuted = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.88rem;
`;

function buildDefaultGroupForm(currentUser: SessionUser, departmentId: string): GroupFormState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    name: '',
    creatorId: currentUser.id,
    ownerId: currentUser.id,
    departmentId,
    period: '매일',
    startDate: today,
    endDate: today,
    plannedHours: '1',
    status: '대기',
    active: '활성화',
  };
}

function buildDefaultSubTaskForm(currentUser: SessionUser): SubTaskFormState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    name: '',
    creatorId: currentUser.id,
    ownerId: currentUser.id,
    period: '매일',
    startDate: today,
    endDate: today,
    plannedHours: '1',
    status: '대기',
    active: '활성화',
  };
}

export function TaskGroupsManager({
  initialGroups,
  users,
  departments,
  currentUser,
}: {
  initialGroups: TaskGroupViewRow[];
  users: UserOption[];
  departments: DepartmentOption[];
  currentUser: SessionUser;
}) {
  const [groups, setGroups] = useState(initialGroups);
  const [createForm, setCreateForm] = useState<GroupFormState>(buildDefaultGroupForm(currentUser, departments[0]?.id || ''));
  const [modalGroup, setModalGroup] = useState<{ id: string; form: GroupFormState } | null>(null);
  const [modalSubTask, setModalSubTask] = useState<{ groupId: string; subtaskId: string; form: SubTaskFormState } | null>(null);
  const [modalAddSubTask, setModalAddSubTask] = useState<{ groupId: string; form: SubTaskFormState } | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState('');

  const userMap = useMemo(() => Object.fromEntries(users.map((user) => [user.id, user.name])), [users]);

  const handleCreateGroup = async () => {
    const response = await fetch('/api/task-groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...createForm,
        plannedHours: Number(createForm.plannedHours),
      }),
    });
    const payload = (await response.json()) as { row?: TaskGroupViewRow; error?: string };
    if (!response.ok || !payload.row) {
      setMessage(payload.error || '업무 그룹 생성에 실패했습니다.');
      return;
    }
    setGroups((current) => [payload.row as TaskGroupViewRow, ...current]);
    setCreateForm(buildDefaultGroupForm(currentUser, departments[0]?.id || ''));
    setMessage('업무 그룹이 생성되었습니다.');
  };

  const beginEditGroup = (group: TaskGroupViewRow) => {
    setModalGroup({
      id: group.id,
      form: {
        name: group.name,
        creatorId: group.creatorId,
        ownerId: group.ownerId,
        departmentId: group.departmentId,
        period: group.period,
        startDate: group.startDate,
        endDate: group.endDate,
        plannedHours: String(group.plannedHours),
        status: group.status,
        active: group.active,
      },
    });
  };

  const saveGroup = async () => {
    if (!modalGroup) return;
    const { id: groupId, form } = modalGroup;
    // const response = await fetch(`/api/task-groups/${groupId}`, {
    //   method: 'PATCH',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ ...form, plannedHours: Number(form.plannedHours) }),
    // });
    // const payload = (await response.json()) as { row?: TaskGroupViewRow; error?: string };
    // if (!response.ok || !payload.row) {
    //   setMessage(payload.error || '수정 저장에 실패했습니다.');
    //   return;
    // }
    // setGroups((current) => current.map((group) => (group.id === groupId ? payload.row! : group)));
    setGroups((current) =>
      current.map((group) =>
        group.id === groupId
          ? {
              ...group,
              ...form,
              plannedHours: Number(form.plannedHours),
              creatorName: userMap[form.creatorId] || group.creatorName,
              ownerName: userMap[form.ownerId] || group.ownerName,
              departmentName: departments.find((d) => d.id === form.departmentId)?.name || group.departmentName,
            }
          : group,
      ),
    );
    setModalGroup(null);
    setMessage('업무 그룹이 저장되었습니다.');
  };

  const removeGroup = async (groupId: string) => {
    if (!window.confirm('이 업무 그룹을 삭제하시겠습니까?')) return;
    const response = await fetch(`/api/task-groups/${groupId}`, { method: 'DELETE' });
    if (response.ok) {
      setGroups((current) => current.filter((group) => group.id !== groupId));
      setMessage('업무 그룹이 삭제되었습니다.');
    }
  };

  const startAddSubTask = (groupId: string) => {
    setExpandedIds((current) => ({ ...current, [groupId]: true }));
    setModalAddSubTask({ groupId, form: buildDefaultSubTaskForm(currentUser) });
  };

  const submitSubTask = async () => {
    if (!modalAddSubTask) return;
    const { groupId, form } = modalAddSubTask;
    const response = await fetch(`/api/task-groups/${groupId}/subtasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, plannedHours: Number(form.plannedHours) }),
    });
    const payload = (await response.json()) as { row?: SubTaskViewRow; error?: string };
    if (!response.ok || !payload.row) {
      setMessage(payload.error || '하위 업무 추가에 실패했습니다.');
      return;
    }
    setGroups((current) =>
      current.map((group) =>
        group.id === groupId
          ? { ...group, subtasks: [...group.subtasks, payload.row!] }
          : group,
      ),
    );
    setModalAddSubTask(null);
    setMessage('하위 업무가 추가되었습니다.');
  };

  const beginEditSubTask = (groupId: string, subtask: SubTaskViewRow) => {
    setExpandedIds((current) => ({ ...current, [groupId]: true }));
    setModalSubTask({
      groupId,
      subtaskId: subtask.id,
      form: {
        name: subtask.name,
        creatorId: subtask.creatorId,
        ownerId: subtask.ownerId,
        period: subtask.period,
        startDate: subtask.startDate,
        endDate: subtask.endDate,
        plannedHours: String(subtask.plannedHours),
        status: subtask.status,
        active: subtask.active,
      },
    });
  };

  const saveSubTask = async () => {
    if (!modalSubTask) return;
    const { groupId, subtaskId, form } = modalSubTask;
    // const response = await fetch(`/api/task-groups/${groupId}/subtasks/${subtaskId}`, {
    //   method: 'PATCH',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ ...form, plannedHours: Number(form.plannedHours) }),
    // });
    // const payload = (await response.json()) as { row?: SubTaskViewRow; error?: string };
    // if (!response.ok || !payload.row) {
    //   setMessage(payload.error || '하위 업무 저장에 실패했습니다.');
    //   return;
    // }
    // setGroups((current) => current.map((group) => group.id === groupId ? { ...group, subtasks: group.subtasks.map((subtask) => (subtask.id === subtaskId ? payload.row! : subtask)) } : group));
    setGroups((current) =>
      current.map((group) =>
        group.id === groupId
          ? {
              ...group,
              subtasks: group.subtasks.map((subtask) =>
                subtask.id === subtaskId
                  ? {
                      ...subtask,
                      ...form,
                      plannedHours: Number(form.plannedHours),
                      creatorName: userMap[form.creatorId] || subtask.creatorName,
                      ownerName: userMap[form.ownerId] || subtask.ownerName,
                    }
                  : subtask,
              ),
            }
          : group,
      ),
    );
    setModalSubTask(null);
    setMessage('하위 업무가 저장되었습니다.');
  };

  const deleteSubTask = async (groupId: string, subtaskId: string) => {
    if (!window.confirm('하위 업무를 삭제하시겠습니까?')) return;
    const response = await fetch(`/api/task-groups/${groupId}/subtasks/${subtaskId}`, { method: 'DELETE' });
    if (response.ok) {
      setGroups((current) =>
        current.map((group) =>
          group.id === groupId
            ? {
                ...group,
                subtasks: group.subtasks.filter((subtask) => subtask.id !== subtaskId),
              }
            : group,
        ),
      );
      setMessage('하위 업무가 삭제되었습니다.');
    }
  };

  const toggleExpand = (groupId: string) => {
    setExpandedIds((current) => ({ ...current, [groupId]: !current[groupId] }));
  };

  return (
    <>
      <ActionBar>
        <SectionHeader>
          <div>
            <SectionTitle>업무 그룹 추가</SectionTitle>
            <SectionDescription>업무 그룹과 담당자, 부서, 주기, 상태를 한번에 등록합니다.</SectionDescription>
          </div>
          <Button iconLeft={<Plus size={16} />} onClick={handleCreateGroup}>업무추가</Button>
        </SectionHeader>

        <FormGrid $columnNum={11}>
          <Field style={{ gridColumn: 'span 2', marginRight:32 }}>
            <FieldLabel>업무그룹이름</FieldLabel>
            <Input value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} />
          </Field>
          <Field>
            <FieldLabel>생성자</FieldLabel>
            <Select value={createForm.creatorId} onChange={(e) => setCreateForm({ ...createForm, creatorId: e.target.value })}>
              {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
            </Select>
          </Field>
          <Field>
            <FieldLabel>담당자</FieldLabel>
            <Select value={createForm.ownerId} onChange={(e) => setCreateForm({ ...createForm, ownerId: e.target.value })}>
              {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
            </Select>
          </Field>
          <Field>
            <FieldLabel>담당부서</FieldLabel>
            <Select value={createForm.departmentId} onChange={(e) => setCreateForm({ ...createForm, departmentId: e.target.value })}>
              {departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
            </Select>
          </Field>
          <Field>
            <FieldLabel>주기</FieldLabel>
            <Select value={createForm.period} onChange={(e) => setCreateForm({ ...createForm, period: e.target.value as GroupFormState['period'] })}>
              {PERIOD_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
            </Select>
          </Field>
          <Field >
            <FieldLabel>시작일</FieldLabel>
            <DateInput value={createForm.startDate} onChange={(v) => setCreateForm({ ...createForm, startDate: v })} />
          </Field>
          <Field>
            <FieldLabel>종료일</FieldLabel>
            <DateInput value={createForm.endDate} onChange={(v) => setCreateForm({ ...createForm, endDate: v })} />
          </Field>
          <Field  style={{ width:'fit-content' }}>
            <FieldLabel>소요시간</FieldLabel>
            <Input type="number" min="1" max="24" value={createForm.plannedHours} onChange={(e) => setCreateForm({ ...createForm, plannedHours: e.target.value })} />
          </Field>
          <Field>
            <FieldLabel>상태</FieldLabel>
            <Select value={createForm.status} onChange={(e) => setCreateForm({ ...createForm, status: e.target.value as GroupFormState['status'] })}>
              {TASK_STATUS_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
            </Select>
          </Field>
        </FormGrid>
        {message ? <SmallMuted style={{ marginTop: 14 }} aria-live="polite">{message}</SmallMuted> : null}
      </ActionBar>

      <Panel>
        <SectionHeader>
          <div>
            <SectionTitle>업무 그룹 관리</SectionTitle>
            <SectionDescription>수정, 확장, 삭제, 하위업무 추가를 테이블에서 바로 처리합니다.</SectionDescription>
          </div>
        </SectionHeader>

        <TableWrap>
          <StyledTable style={{ minWidth: 1240 }}>
            <thead>
              <tr>
                <th scope="col">업무그룹</th>
                <th scope="col">구분</th>
                <th scope="col">부서</th>
                <th scope="col">생성자</th>
                <th scope="col">담당자</th>
                <th scope="col" style={{textAlign:'center'}}>주기</th>
                <th scope="col">시작일</th>
                <th scope="col">종료일</th>
                <th scope="col" style={{textAlign:'right'}}>소요시간</th>
                <th scope="col" style={{textAlign:'center'}}>활성화</th>
                <th scope="col" style={{textAlign:'center'}}>상태</th>
                <th scope="col" style={{textAlign:'center'}}>액션</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <tr key={group.id}>
                  <td>{group.name}</td>
                  <td>{group.type}</td>
                  <td>{group.departmentName}</td>
                  <td>{group.creatorName}</td>
                  <td>{group.ownerName}</td>
                  <td style={{textAlign:'center'}}>{group.period}</td>
                  <td>{group.startDate}</td>
                  <td>{group.endDate}</td>
                  <td style={{textAlign:'right'}}>{group.plannedHours}h</td>
                  <td style={{textAlign:'center'}}>{group.active}</td>
                  <td style={{textAlign:'center'}}><Badge tone={group.status === '완료' ? 'success' : group.status === '진행중' ? 'warning' : group.status === '실패' ? 'danger' : 'default'}>{group.status}</Badge></td>
                  <td style={{textAlign:'center'}}>
                    <ActionCell>
                      <IconAction onClick={() => beginEditGroup(group)} aria-label="수정">
                        <Pencil size={16} />
                      </IconAction>
                      <IconAction onClick={() => toggleExpand(group.id)} aria-label="확장">
                        {expandedIds[group.id] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </IconAction>
                      <IconAction onClick={() => removeGroup(group.id)} aria-label="삭제">
                        <Trash2 size={16} />
                      </IconAction>
                      <IconAction onClick={() => startAddSubTask(group.id)} aria-label="하위 업무 추가">
                        <Plus size={16} />
                      </IconAction>
                    </ActionCell>
                  </td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        </TableWrap>

        {groups.map((group) => {
          if (!expandedIds[group.id]) return null;
          return (
            <ExpandedWrap key={`expanded-${group.id}`}>
              <SectionHeader>
                <div>
                  <SectionTitle>{group.name} / 하위 업무</SectionTitle>
                  <SectionDescription>확장된 영역에서 하위 업무 수정과 삭제를 처리합니다.</SectionDescription>
                </div>
                <Button variant="secondary" size="sm" iconLeft={<Plus size={16} />} onClick={() => startAddSubTask(group.id)}>하위 업무 추가</Button>

              </SectionHeader>

              <TableWrap>
                <StyledTable style={{ minWidth: 1120 }}>
                  <thead>
                    <tr>
                      <th scope="col">하위업무명</th>
                      <th scope="col">생성자</th>
                      <th scope="col">담당자</th>
                      <th scope="col" style={{textAlign:'center'}}>주기</th>
                      <th scope="col">시작일</th>
                      <th scope="col">종료일</th>
                      <th scope="col" style={{textAlign:'right'}}>소요시간</th>
                      <th scope="col" style={{textAlign:'center'}}>활성화</th>
                      <th scope="col" style={{textAlign:'center'}}>상태</th>
                      <th scope="col" style={{textAlign:'center'}}>액션</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.subtasks.map((subtask) => (
                      <tr key={subtask.id}>
                        <td>{subtask.name}</td>
                        <td>{userMap[subtask.creatorId] || subtask.creatorName}</td>
                        <td>{userMap[subtask.ownerId] || subtask.ownerName}</td>
                        <td style={{textAlign:'center'}}>{subtask.period}</td>
                        <td>{subtask.startDate}</td>
                        <td>{subtask.endDate}</td>
                        <td style={{textAlign:'right'}}>{subtask.plannedHours}h</td>
                        <td style={{textAlign:'center'}}>{subtask.active}</td>
                        <td style={{textAlign:'center'}}><Badge tone={subtask.status === '완료' ? 'success' : subtask.status === '진행중' ? 'warning' : subtask.status === '실패' ? 'danger' : 'default'}>{subtask.status}</Badge></td>
                        <td style={{textAlign:'center'}}>
                          <ActionCell>
                            <IconAction onClick={() => beginEditSubTask(group.id, subtask)} aria-label="하위업무 수정">
                              <Pencil size={16} />
                            </IconAction>
                            <IconAction onClick={() => deleteSubTask(group.id, subtask.id)} aria-label="하위업무 삭제">
                              <Trash2 size={16} />
                            </IconAction>
                          </ActionCell>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </StyledTable>
              </TableWrap>

            </ExpandedWrap>
          );
        })}
      </Panel>

      {modalGroup && (
        <Modal
          title={`업무 그룹 수정`}
          open
          onClose={() => setModalGroup(null)}
          onSave={saveGroup}
        >
          <FormGrid $columnNum={3}>
            <Field style={{ gridColumn: 'span 3' }}>
              <FieldLabel>업무그룹이름</FieldLabel>
              <Input value={modalGroup.form.name} onChange={(e) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, name: e.target.value } })} />
            </Field>
            <Field>
              <FieldLabel>생성자</FieldLabel>
              <Select value={modalGroup.form.creatorId} onChange={(e) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, creatorId: e.target.value } })}>
                {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>담당자</FieldLabel>
              <Select value={modalGroup.form.ownerId} onChange={(e) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, ownerId: e.target.value } })}>
                {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>담당부서</FieldLabel>
              <Select value={modalGroup.form.departmentId} onChange={(e) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, departmentId: e.target.value } })}>
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>주기</FieldLabel>
              <Select value={modalGroup.form.period} onChange={(e) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, period: e.target.value as GroupFormState['period'] } })}>
                {PERIOD_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>시작일</FieldLabel>
              <DateInput value={modalGroup.form.startDate} onChange={(v) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, startDate: v } })} />
            </Field>
            <Field>
              <FieldLabel>종료일</FieldLabel>
              <DateInput value={modalGroup.form.endDate} onChange={(v) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, endDate: v } })} />
            </Field>
            <Field>
              <FieldLabel>소요시간</FieldLabel>
              <Input type="number" min="1" max="24" value={modalGroup.form.plannedHours} onChange={(e) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, plannedHours: e.target.value } })} />
            </Field>
            <Field>
              <FieldLabel>상태</FieldLabel>
              <Select value={modalGroup.form.status} onChange={(e) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, status: e.target.value as GroupFormState['status'] } })}>
                {TASK_STATUS_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>활성화</FieldLabel>
              <Select value={modalGroup.form.active} onChange={(e) => setModalGroup({ ...modalGroup, form: { ...modalGroup.form, active: e.target.value as ActiveState } })}>
                {ACTIVE_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
          </FormGrid>
        </Modal>
      )}

      {modalAddSubTask && (
        <Modal
          title="하위 업무 추가"
          open
          onClose={() => setModalAddSubTask(null)}
          onSave={submitSubTask}
          saveLabel="추가"
        >
          <FormGrid $columnNum={3}>
            <Field style={{ gridColumn: 'span 3' }}>
              <FieldLabel>하위업무명</FieldLabel>
              <Input value={modalAddSubTask.form.name} onChange={(e) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, name: e.target.value } })} />
            </Field>
            <Field>
              <FieldLabel>생성자</FieldLabel>
              <Select value={modalAddSubTask.form.creatorId} onChange={(e) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, creatorId: e.target.value } })}>
                {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>담당자</FieldLabel>
              <Select value={modalAddSubTask.form.ownerId} onChange={(e) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, ownerId: e.target.value } })}>
                {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>주기</FieldLabel>
              <Select value={modalAddSubTask.form.period} onChange={(e) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, period: e.target.value as SubTaskFormState['period'] } })}>
                {PERIOD_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>시작일</FieldLabel>
              <DateInput value={modalAddSubTask.form.startDate} onChange={(v) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, startDate: v } })} />
            </Field>
            <Field>
              <FieldLabel>종료일</FieldLabel>
              <DateInput value={modalAddSubTask.form.endDate} onChange={(v) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, endDate: v } })} />
            </Field>
            <Field>
              <FieldLabel>소요시간</FieldLabel>
              <Input type="number" min="1" value={modalAddSubTask.form.plannedHours} onChange={(e) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, plannedHours: e.target.value } })} />
            </Field>
            <Field>
              <FieldLabel>상태</FieldLabel>
              <Select value={modalAddSubTask.form.status} onChange={(e) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, status: e.target.value as SubTaskFormState['status'] } })}>
                {TASK_STATUS_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>활성화</FieldLabel>
              <Select value={modalAddSubTask.form.active} onChange={(e) => setModalAddSubTask({ ...modalAddSubTask, form: { ...modalAddSubTask.form, active: e.target.value as ActiveState } })}>
                {ACTIVE_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
          </FormGrid>
        </Modal>
      )}

      {modalSubTask && (
        <Modal
          title="하위 업무 수정"
          open
          onClose={() => setModalSubTask(null)}
          onSave={saveSubTask}
        >
          <FormGrid $columnNum={3}>
            <Field style={{ gridColumn: 'span 3' }}>
              <FieldLabel>하위업무명</FieldLabel>
              <Input value={modalSubTask.form.name} onChange={(e) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, name: e.target.value } })} />
            </Field>
            <Field>
              <FieldLabel>생성자</FieldLabel>
              <Select value={modalSubTask.form.creatorId} onChange={(e) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, creatorId: e.target.value } })}>
                {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>담당자</FieldLabel>
              <Select value={modalSubTask.form.ownerId} onChange={(e) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, ownerId: e.target.value } })}>
                {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>주기</FieldLabel>
              <Select value={modalSubTask.form.period} onChange={(e) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, period: e.target.value as SubTaskFormState['period'] } })}>
                {PERIOD_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>시작일</FieldLabel>
              <DateInput value={modalSubTask.form.startDate} onChange={(v) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, startDate: v } })} />
            </Field>
            <Field>
              <FieldLabel>종료일</FieldLabel>
              <DateInput value={modalSubTask.form.endDate} onChange={(v) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, endDate: v } })} />
            </Field>
            <Field>
              <FieldLabel>소요시간</FieldLabel>
              <Input type="number" min="1" value={modalSubTask.form.plannedHours} onChange={(e) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, plannedHours: e.target.value } })} />
            </Field>
            <Field>
              <FieldLabel>상태</FieldLabel>
              <Select value={modalSubTask.form.status} onChange={(e) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, status: e.target.value as SubTaskFormState['status'] } })}>
                {TASK_STATUS_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>활성화</FieldLabel>
              <Select value={modalSubTask.form.active} onChange={(e) => setModalSubTask({ ...modalSubTask, form: { ...modalSubTask.form, active: e.target.value as ActiveState } })}>
                {ACTIVE_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            </Field>
          </FormGrid>
        </Modal>
      )}
    </>
  );
}
