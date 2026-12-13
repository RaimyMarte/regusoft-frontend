import { useEffect, useState } from 'react';
import { regulatoryRecordService } from '../services/regulatoryRecordService';

export function useApiHealth() {
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;

    regulatoryRecordService
      .checkHealth()
      .then(() => {
        if (mounted) setApiOnline(true);
      })
      .catch(() => {
        if (mounted) setApiOnline(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return { apiOnline, setApiOnline };
}
