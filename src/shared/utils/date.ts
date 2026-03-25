function parseValidDate(dateString: string): Date | null {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

export function formatDate(dateString: string): string {
  const date = parseValidDate(dateString);
  if (!date) return '날짜 정보 없음';

  return date.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateShort(dateString: string): string {
  const date = parseValidDate(dateString);
  if (!date) return '날짜 정보 없음';

  return date.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export function formatTime(dateString: string): string {
  const date = parseValidDate(dateString);
  if (!date) return '-';

  return date.toLocaleString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function timeUntilDeadline(dateString: string): string {
  const now = new Date();
  const deadline = parseValidDate(dateString);
  if (!deadline) return '일정 미정';

  const diff = deadline.getTime() - now.getTime();

  if (diff < 0) return '마감됨';

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days > 0) return `${days}일 ${hours}시간`;
  return `${hours}시간`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'ended':
      return '#999';
    case 'ongoing':
      return '#4CAF50';
    case 'upcoming':
      return '#2196F3';
    default:
      return '#666';
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'ended':
      return '종료됨';
    case 'ongoing':
      return '진행중';
    case 'upcoming':
      return '예정';
    default:
      return status;
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    maximumFractionDigits: 0,
  }).format(amount);
}
