import Link from 'next/link';

import { getDashboardHomeData, getWorkplanMainData } from '@/lib/mock-db';

import styles from './landing.module.css';

export const dynamic = 'force-dynamic';

export default function LandingPage() {
  const dashboard = getDashboardHomeData();
  const workplan = getWorkplanMainData();
  const averageAchievement =
    workplan.achievementCards.reduce((sum, item) => sum + item.rate, 0) / workplan.achievementCards.length;

  return (
    <main className={styles.shell}>
      <section className={styles.hero}>
        <div>
          <div className={styles.eyebrow}>DX BOARD</div>
          <h1 className={styles.headline}>
            모니터링에 강한
            <br />
            최신 DX 운영 대시보드
          </h1>
          <p className={styles.description}>
            DX Dashboard와 Workplan을 한 프로젝트로 통합한 운영 콘솔입니다.
            성공/실패 모니터링, 실행 로그 조회, 부문별 업무 추적, 문서 연동까지 고가시성 UI로 구성했습니다.
          </p>
          <div className={styles.buttonRow}>
            <Link href="/login" className={styles.primaryLink}>
              로그인 시작
            </Link>
            <Link href="/login?redirect=/dashboard" className={styles.secondaryLink}>
              데모 화면 보기
            </Link>
          </div>
        </div>

        <div className={styles.previewGrid}>
          <div className={styles.miniCard}>
            <div className={styles.miniLabel}>오늘 작업 성공</div>
            <div className={styles.miniValue}>{dashboard.jobStatus.success}건</div>
          </div>
          <div className={styles.miniCard}>
            <div className={styles.miniLabel}>실행중 과제</div>
            <div className={styles.miniValue}>{dashboard.jobStatus.running}건</div>
          </div>
          <div className={styles.miniCard}>
            <div className={styles.miniLabel}>온라인 머신</div>
            <div className={styles.miniValue}>4대</div>
          </div>
          <div className={styles.miniCard}>
            <div className={styles.miniLabel}>평균 달성률</div>
            <div className={styles.miniValue}>{averageAchievement.toFixed(1)}%</div>
          </div>
        </div>
      </section>

      <section className={styles.previewPanel}>
        <div className={styles.previewSection}>
          <div className={styles.sectionTitle}>업무 모니터링</div>
          <div className={styles.bars}>
            {workplan.achievementCards.map((item) => (
              <div className={styles.barRow} key={item.id}>
                <div className={styles.barHeader}>
                  <span>{item.title}</span>
                  <span>{item.rate.toFixed(1)}%</span>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{ width: `${item.rate}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.previewSection}>
          <div className={styles.sectionTitle}>실행 상태 요약</div>
          <div className={styles.bars}>
            {dashboard.trendMetrics.map((item) => (
              <div className={styles.barRow} key={item.key}>
                <div className={styles.barHeader}>
                  <span>{item.title}</span>
                  <span>{item.rate.toFixed(1)}%</span>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{ width: `${item.rate}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.previewSection}>
          <div className={styles.sectionTitle}>업무 리스트 미리보기</div>
          <div className={styles.list}>
            {workplan.taskList.slice(0, 5).map((item) => (
              <div className={styles.listRow} key={item.id}>
                <span>{item.taskName}</span>
                <span className={styles.listMeta}>{item.ownerName}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
