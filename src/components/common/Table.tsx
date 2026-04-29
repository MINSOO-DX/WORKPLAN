import styled from 'styled-components';

export const TableWrap = styled.div`
  width: 100%;
  overflow: auto;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(8, 15, 29, 0.34);
`;

export const StyledTable = styled.table`
  /* min-width: max(960px, 100%); */
  min-width: 960px;
  width: 100%;
  table-layout: auto;
  border-spacing: 0;

  th,
  td {
    padding: 14px 16px;
    text-align: left;
    border-bottom: 1px solid rgba(148, 163, 184, 0.12);
    white-space: nowrap;
  }

  th {
    background: rgba(255, 255, 255, 0.03);
    color: ${({ theme }) => theme.colors.textSoft};
    font-size: 0.86rem;
    font-weight: 800;
  }

  thead tr:first-child th:first-child {
    border-top-left-radius: ${({ theme }) => theme.radius.md};
  }

  thead tr:first-child th:last-child {
    border-top-right-radius: ${({ theme }) => theme.radius.md};
  }

  td {
    color: ${({ theme }) => theme.colors.text};
    font-size: 0.92rem;
  }

  td:has(input),
  td:has(select) {
    min-width: 140px;
  }

  td:has(input:not([type="date"]):not([type="number"])) {
    min-width: 200px;
  }

  tbody tr:hover td {
    background: rgba(255, 255, 255, 0.025);
  }
`;
