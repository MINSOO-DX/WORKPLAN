"use client";

import { ExternalLink, FileText, Paperclip, Pencil, Play } from "lucide-react";
import { useMemo, useState } from "react";
import styled from "styled-components";

import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Select } from "@/components/common/Form";
import {
  SectionDescription,
  SectionHeader,
  SectionTitle,
} from "@/components/common/Section";
import { StyledTable, TableWrap } from "@/components/common/Table";
import { TASK_STATUS_OPTIONS } from "@/lib/constants";
import { formatNullableDateTime } from "@/lib/utils/format";
import type { DocumentRef, TaskMainRow, TaskStatus } from "@/types/domain";

import { DocumentPickerModal } from "./DocumentPickerModal";

const SummaryRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const SummaryCard = styled(Card)`
  padding: 18px;
`;

const Label = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.88rem;
  margin-bottom: 10px;
`;

const Value = styled.div`
  font-size: 1.4rem;
  font-weight: 900;
`;

const Panel = styled(Card)`
  padding: 24px;
`;

const ActionWrap = styled.div`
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
  background: rgba(255, 255, 255, 0.04);
  color: ${({ theme }) => theme.colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const IconAnchor = styled.a`
  width: 36px;
  height: 36px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255, 255, 255, 0.04);
  color: ${({ theme }) => theme.colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

function tone(status: TaskMainRow["status"]) {
  switch (status) {
    case "완료":
      return "success";
    case "진행중":
      return "warning";
    case "실패":
      return "danger";
    default:
      return "default";
  }
}

export function TaskMainBoard({
  initialRows,
  documents,
}: {
  initialRows: TaskMainRow[];
  documents: DocumentRef[];
}) {
  const [rows, setRows] = useState(initialRows);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [mappingTaskId, setMappingTaskId] = useState<string | null>(null);
  const [editingStatusId, setEditingStatusId] = useState<string | null>(null);
  const [editingStatus, setEditingStatus] = useState<TaskStatus | null>(null);

  const summary = useMemo(
    () => ({
      total: rows.length,
      pending: rows.filter((row) => row.status === "대기").length,
      running: rows.filter((row) => row.status === "진행중").length,
      completed: rows.filter((row) => row.status === "완료").length,
    }),
    [rows],
  );

  const updateRow = (nextRow: TaskMainRow) => {
    setRows((current) =>
      current.map((row) => (row.id === nextRow.id ? nextRow : row)),
    );
  };

  const beginEditStatus = (row: TaskMainRow) => {
    setEditingStatusId(row.id);
    setEditingStatus(row.status);
  };

  const confirmStatus = async (taskId: string) => {
    if (!editingStatus) return;
    setLoadingId(taskId);
    try {
      const response = await fetch(`/api/task-items/${taskId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: editingStatus }),
      });
      const payload = (await response.json()) as { row?: TaskMainRow };
      if (response.ok && payload.row) {
        updateRow(payload.row);
      } else {
        setRows((current) =>
          current.map((r) =>
            r.id === taskId ? { ...r, status: editingStatus } : r,
          ),
        );
      }
    } catch {
      setRows((current) =>
        current.map((r) =>
          r.id === taskId ? { ...r, status: editingStatus } : r,
        ),
      );
    } finally {
      setLoadingId(null);
      setEditingStatusId(null);
      setEditingStatus(null);
    }
  };

  const cancelEditStatus = () => {
    setEditingStatusId(null);
    setEditingStatus(null);
  };

  const selectedTask = rows.find((row) => row.id === mappingTaskId) || null;

  return (
    <>
      <SummaryRow>
        <SummaryCard>
          <Label>전체 업무</Label>
          <Value>{summary.total}</Value>
        </SummaryCard>
        <SummaryCard>
          <Label>대기</Label>
          <Value>{summary.pending}</Value>
        </SummaryCard>
        <SummaryCard>
          <Label>진행중</Label>
          <Value>{summary.running}</Value>
        </SummaryCard>
        <SummaryCard>
          <Label>완료</Label>
          <Value>{summary.completed}</Value>
        </SummaryCard>
      </SummaryRow>

      <Panel>
        <SectionHeader>
          <div>
            <SectionTitle>개인 업무</SectionTitle>
            <SectionDescription>
              본인이 담당하는 하위업무 목록입니다. 상태 수정 후 완료 버튼으로
              반영합니다.
            </SectionDescription>
          </div>
          <Badge tone="primary">오늘 기준</Badge>
        </SectionHeader>

        <TableWrap>
          <StyledTable style={{ minWidth: 1180 }}>
            <thead>
              <tr>
                <th scope="col">업무 그룹</th>
                <th scope="col">하위업무명</th>
                <th scope="col">생성자</th>
                <th scope="col">담당자</th>
                <th scope="col" style={{ textAlign: "center" }}>
                  주기
                </th>
                <th scope="col">시작 시간</th>
                <th scope="col">종료 시간</th>
                <th scope="col" style={{ textAlign: "right" }}>
                  소요 예정
                </th>
                <th scope="col" style={{ textAlign: "center" }}>
                  상태
                </th>
                <th scope="col" style={{ textAlign: "center" }}>
                  액션
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.groupName}</td>
                  <td>{row.subtaskName}</td>
                  <td>{row.creatorName}</td>
                  <td>{row.ownerName}</td>
                  <td style={{ textAlign: "center" }}>{row.period}</td>
                  <td>{formatNullableDateTime(row.startTime)}</td>
                  <td>{formatNullableDateTime(row.endTime)}</td>
                  <td style={{ textAlign: "right" }}>{row.plannedHours}h</td>
                  <td style={{ textAlign: "center" }}>
                    {editingStatusId === row.id ? (
                      <Select
                        value={editingStatus ?? row.status}
                        onChange={(e) =>
                          setEditingStatus(e.target.value as TaskStatus)
                        }
                        style={{ minWidth: 80 }}
                      >
                        {TASK_STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </Select>
                    ) : (
                      <Badge tone={tone(row.status)}>{row.status}</Badge>
                    )}
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <ActionWrap>
                      <IconButton
                        onClick={() => setMappingTaskId(row.id)}
                        aria-label="관련 문서 연결"
                      >
                        <Paperclip size={16} />
                      </IconButton>

                      {row.relatedDocument ? (
                        <IconAnchor
                          href={row.relatedDocument.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="관련 문서 열기"
                        >
                          <FileText size={16} />
                        </IconAnchor>
                      ) : null}

                      {row.relatedDocument ? (
                        <IconAnchor
                          href={row.relatedDocument.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="외부 문서 이동"
                        >
                          <ExternalLink size={16} />
                        </IconAnchor>
                      ) : null}
                      {editingStatusId === row.id ? (
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => confirmStatus(row.id)}
                          disabled={loadingId === row.id}
                        >
                          저장
                        </Button>
                      ) : (
                        <IconButton
                          onClick={() => beginEditStatus(row)}
                          aria-label="상태 수정"
                        >
                          <Pencil size={16} />
                        </IconButton>
                      )}

                      <Button
                        size="sm"
                        variant="secondary"
                        iconLeft={<Play size={16} />}
                      >
                        RPA 시작
                      </Button>
                    </ActionWrap>
                  </td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        </TableWrap>
      </Panel>

      {selectedTask ? (
        <DocumentPickerModal
          documents={documents}
          onClose={() => setMappingTaskId(null)}
          onSelect={async (documentId) => {
            const response = await fetch(
              `/api/task-items/${selectedTask.id}/document`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ documentId }),
              },
            );
            const payload = (await response.json()) as { row?: TaskMainRow };
            if (response.ok && payload.row) updateRow(payload.row);
          }}
        />
      ) : null}
    </>
  );
}
