'use client';

import { Lock, User2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo, useState, type FormEvent } from 'react';

import styles from './LoginForm.module.css';

export function LoginForm({ redirectTo = '/main' }: { redirectTo?: string }) {
  const router = useRouter();
  const [username, setUsername] = useState('dxadmin');
  const [password, setPassword] = useState('Admin!123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const helperText = useMemo(
    () => '관리자: dxadmin / Admin!123 · 담당자: eunha / Worker!123',
    [],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    console.log('hello')
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ username, password }),
      // });
      // const payload = (await response.json()) as { error?: string };
      // if (!response.ok) {
      //   setError(payload.error || '로그인에 실패했습니다.');
      //   return;
      // }

      router.push(redirectTo || '/main');
      router.refresh();
    } catch {
      setError('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.wrapper} onSubmit={handleSubmit}>
      <h1 className={styles.title}>Log In</h1>
      <p className={styles.description}>
        업무 모니터링, DX VIEW, 워크플랜을 한 화면에서 확인할 수 있는 통합 운영 콘솔입니다.
      </p>

      {error ? <div className={styles.errorText}>{error}</div> : null}

      <label className={styles.field}>
        <span className={styles.labelText}>ID</span>
        <span className={styles.inputWrap}>
          <span className={styles.iconBox}>
            <User2 size={18} />
          </span>
          <input
            className={styles.input}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
          />
        </span>
      </label>

      <label className={styles.field}>
        <span className={styles.labelText}>Password</span>
        <span className={styles.inputWrap}>
          <span className={styles.iconBox}>
            <Lock size={18} />
          </span>
          <input
            className={styles.input}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
        </span>
      </label>

      <button className={styles.submit} type="submit" disabled={loading}>
        {loading ? '로그인 중...' : '로그인'}
      </button>

      <div className={styles.helper}>{helperText}</div>
    </form>
  );
}
