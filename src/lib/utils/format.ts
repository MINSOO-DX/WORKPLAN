export function clampRate(value: number) {
  return Math.max(0, Math.min(100, Number(value.toFixed(1))));
}

export function formatPercent(value: number) {
  return `${clampRate(value).toFixed(1)}%`;
}

export function formatHours(value: number) {
  return `${value.toFixed(1)}h`;
}

export function formatDurationSeconds(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainSeconds = seconds % 60;
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    const remainMinutes = minutes % 60;
    return `${hours}h ${remainMinutes}m`;
  }
  return `${minutes}m ${remainSeconds}s`;
}

export function formatNullableDateTime(value?: string) {
  if (!value) return '-';
  return value;
}
