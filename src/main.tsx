import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from '@app/router';
import { loadInitialData } from '@data/loaders/loadInitialData';
import { ErrorState, LoadingState } from '@shared/ui';
import './styles/globals.css';

function BootstrapApp() {
  const [status, setStatus] = React.useState<'loading' | 'ready' | 'error'>('loading');

  const initialize = React.useCallback(async () => {
    setStatus('loading');

    try {
      await loadInitialData();
      setStatus('ready');
    } catch (error) {
      console.error('Failed to load initial data:', error);
      setStatus('error');
    }
  }, []);

  React.useEffect(() => {
    void initialize();
  }, [initialize]);

  if (status === 'loading') {
    return <LoadingState />;
  }

  if (status === 'error') {
    return (
      <ErrorState
        message="초기 데이터를 불러오지 못했습니다. 네트워크 상태를 확인한 뒤 다시 시도해주세요."
        onRetry={() => void initialize()}
      />
    );
  }

  return <App />;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BootstrapApp />
  </React.StrictMode>,
);
