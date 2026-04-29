'use client';

import { useSearchParams } from 'next/navigation';

import { LoginForm } from '@/components/auth/LoginForm';

import styles from './page.module.css';

export  function LoginPageClient() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/main';

  return (
    <main className={styles.shell}>
      <section className={styles.hero}>
        <div className={styles.kicker}>DX BOARD · CSR Login</div>
        <h1 className={styles.title}>Log In</h1>
        <p className={styles.description}>
description
        </p>

        <div className={styles.monitorPanel}>
          <section className={styles.miniPanel}>
            <div className={styles.panelTitle}>업무 모니터링 Preview</div>
            <div className={styles.grid}>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Daily</div>
                <strong>84.6%</strong>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Weekly</div>
                <strong>87.5%</strong>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Monthly</div>
                <strong>63.6%</strong>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Yearly</div>
                <strong>63.6%</strong>
              </div>
            </div>
          </section>

          <section className={styles.miniPanel}>
            <div className={styles.panelTitle}>실시간 운영 요약</div>
            <div className={styles.stack}>
              <div className={styles.stat}>
                <div className={styles.statLabel}>성공한 과제</div>
                <strong>12건</strong>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>실행 중</div>
                <strong>3건</strong>
              </div>
            </div>
          </section>
        </div>
      </section>

      <div className={styles.formWrap}>
        <LoginForm redirectTo={redirectTo} />
      </div>
    </main>
  );
}
