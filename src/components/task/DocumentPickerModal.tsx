'use client';

import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import styled from 'styled-components';

import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Form';
import type { DocumentRef } from '@/types/domain';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(2, 6, 23, 0.7);
  backdrop-filter: blur(6px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

const Modal = styled.div`
  width: min(960px, 100%);
  max-height: min(80vh, 720px);
  display: flex;
  flex-direction: column;
  border-radius: ${({ theme }) => theme.radius.xl};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(10, 22, 40, 0.98);
  box-shadow: ${({ theme }) => theme.colors.shadow};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Title = styled.h3`
  margin: 0;
  font-size: 1.2rem;
`;

const Body = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;

const SearchWrap = styled.div`
  position: relative;
  margin-bottom: 18px;
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.textMuted};
`;

const SearchInput = styled(Input)`
  padding-left: 44px;
`;

const Grid = styled.div`
  display: grid;
  gap: 12px;
  overflow-y: auto;
  flex: 1;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`;

const DocCard = styled.button<{ $selected: boolean }>`
  border: 1px solid ${({ $selected, theme }) => ($selected ? 'rgba(59,130,246,0.44)' : theme.colors.border)};
  background: ${({ $selected }) => ($selected ? 'rgba(59,130,246,0.12)' : 'rgba(255,255,255,0.03)')};
  color: ${({ theme }) => theme.colors.text};
  padding: 16px;
  border-radius: ${({ theme }) => theme.radius.md};
  text-align: left;
`;

const DocMeta = styled.div`
  margin-top: 8px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
  line-height: 1.55;
`;

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 18px 24px 24px;
`;

export function DocumentPickerModal({
  documents,
  onClose,
  onSelect,
}: {
  documents: DocumentRef[];
  onClose: () => void;
  onSelect: (documentId: string) => Promise<void>;
}) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(documents[0]?.id ?? null);
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(
    () =>
      documents.filter((doc) => {
        const target = `${doc.number} ${doc.title} ${doc.drafter}`.toLowerCase();
        return target.includes(query.toLowerCase());
      }),
    [documents, query],
  );

  const handleConfirm = async () => {
    if (!selectedId) return;
    setLoading(true);
    try {
      await onSelect(selectedId);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Overlay onClick={onClose}>
      <Modal role="dialog" aria-modal="true" aria-label="완결문서 선택" onClick={(e) => e.stopPropagation()}>
        <Header>
          <div>
            <Title>완결문서 선택</Title>
            <div style={{ color: '#94a3b8', marginTop: 6 }}>그룹웨어 문서를 선택하여 업무와 연결합니다.</div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} iconLeft={<X size={16} />}>
            닫기
          </Button>
        </Header>
        <Body>
          <SearchWrap>
            <SearchIcon>
              <Search size={18} />
            </SearchIcon>
            <SearchInput placeholder="문서번호 또는 제목으로 검색하세요" value={query} onChange={(event) => setQuery(event.target.value)} />
          </SearchWrap>
          <Grid>
            {filtered.map((doc) => (
              <DocCard key={doc.id} $selected={selectedId === doc.id} onClick={() => setSelectedId(doc.id)}>
                <strong>{doc.title}</strong>
                <DocMeta>
                  문서번호: {doc.number}
                  <br />
                  기안자: {doc.drafter} · 완결일: {doc.approvedAt}
                </DocMeta>
              </DocCard>
            ))}
          </Grid>
        </Body>
        <Footer>
          <Button variant="secondary" onClick={onClose}>취소</Button>
          <Button onClick={handleConfirm} disabled={!selectedId || loading}>{loading ? '연결 중...' : '확인'}</Button>
        </Footer>
      </Modal>
    </Overlay>
  );
}
