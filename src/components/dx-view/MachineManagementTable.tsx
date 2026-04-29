'use client';

import { Pencil } from 'lucide-react';
import { useState } from 'react';
import styled from 'styled-components';

import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Field, FieldLabel, FormGrid, Input, Select } from '@/components/common/Form';
import { Modal } from '@/components/common/Modal';
import { SectionDescription, SectionHeader, SectionTitle } from '@/components/common/Section';
import { StyledTable, TableWrap } from '@/components/common/Table';
import { MACHINE_STATUS_OPTIONS } from '@/lib/constants';
import type { MachineViewRow } from '@/types/domain';

const Panel = styled(Card)`
  padding: 24px;
`;

const ActionCell = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const IconButton = styled.button`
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

function tone(status: MachineViewRow['status']) {
  if (status === '온라인') return 'success';
  if (status === '점검중') return 'warning';
  return 'danger';
}

export function MachineManagementTable({
  initialRows,
  departments,
}: {
  initialRows: MachineViewRow[];
  departments: Array<{ id: string; name: string }>;
}) {
  const [rows, setRows] = useState(initialRows);
  const [editingRow, setEditingRow] = useState<MachineViewRow | null>(null);
  const [draft, setDraft] = useState<{ editableAlias: string; username: string; departmentId: string; status: MachineViewRow['status'] } | null>(null);

  const beginEdit = (row: MachineViewRow) => {
    setEditingRow(row);
    setDraft({
      editableAlias: row.editableAlias,
      username: row.username,
      departmentId: row.departmentId,
      status: row.status,
    });
  };

  const closeModal = () => {
    setEditingRow(null);
    setDraft(null);
  };

  const save = async () => {
    if (!draft || !editingRow) return;
    // const response = await fetch(`/api/machines/${editingRow.id}`, {
    //   method: 'PATCH',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(draft),
    // });
    // const payload = (await response.json()) as { row?: MachineViewRow };
    // if (response.ok && payload.row) {
    //   setRows((current) => current.map((row) => (row.id === editingRow.id ? payload.row! : row)));
    // }
    setRows((current) => current.map((row) => row.id === editingRow.id ? { ...row, ...draft, departmentName: departments.find((d) => d.id === draft.departmentId)?.name || row.departmentName } : row));
    closeModal();
  };

  return (
    <Panel>
      <SectionHeader>
        <div>
          <SectionTitle>로그 수집 전체 머신 관리표</SectionTitle>
          <SectionDescription>수정 클릭 시 머신별 사용자/별칭/부서를 즉시 변경할 수 있습니다.</SectionDescription>
        </div>
        <Button variant="secondary">머신 {rows.length}대</Button>
      </SectionHeader>

      <TableWrap>
        <StyledTable style={{ minWidth: 1180 }}>
          <thead>
            <tr>
              <th scope="col">호스트명</th>
              <th scope="col">IP</th>
              <th scope="col">별칭</th>
              <th scope="col">사용자</th>
              <th scope="col">부서</th>
              <th scope="col">에이전트</th>
              <th scope="col" style={{textAlign:'center'}}>상태</th>
              <th scope="col">최종 수집</th>
              <th scope="col" style={{textAlign:'center'}}>액션</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.hostname}</td>
                <td>{row.ipAddress}</td>
                <td>{row.editableAlias}</td>
                <td>{row.username}</td>
                <td>{row.departmentName}</td>
                <td>{row.agentVersion}</td>
                <td style={{textAlign:'center'}}><Badge tone={tone(row.status)}>{row.status}</Badge></td>
                <td>{row.lastSeenAt}</td>
                <td style={{textAlign:'center'}}>
                  <ActionCell>
                    <IconButton onClick={() => beginEdit(row)} aria-label="수정">
                      <Pencil size={16} />
                    </IconButton>
                  </ActionCell>
                </td>
              </tr>
            ))}
          </tbody>
        </StyledTable>
      </TableWrap>

      {editingRow && draft && (
        <Modal title={`머신 수정 · ${editingRow.hostname}`} open onClose={closeModal} onSave={save}>
          <FormGrid $columnNum={2}>
            <Field>
              <FieldLabel>별칭</FieldLabel>
              <Input value={draft.editableAlias} onChange={(e) => setDraft({ ...draft, editableAlias: e.target.value })} />
            </Field>
            <Field>
              <FieldLabel>사용자명</FieldLabel>
              <Input value={draft.username} onChange={(e) => setDraft({ ...draft, username: e.target.value })} />
            </Field>
            <Field>
              <FieldLabel>부서</FieldLabel>
              <Select value={draft.departmentId} onChange={(e) => setDraft({ ...draft, departmentId: e.target.value })}>
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </Select>
            </Field>
            <Field>
              <FieldLabel>상태</FieldLabel>
              <Select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as MachineViewRow['status'] })}>
                {MACHINE_STATUS_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </Select>
            </Field>
          </FormGrid>
        </Modal>
      )}
    </Panel>
  );
}
