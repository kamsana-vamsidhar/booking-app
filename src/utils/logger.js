export const logEvent = (type, payload = {}) => {
  const entry = {
    type,
    payload,
    time: new Date().toISOString(),
  };

  console.log('[booking-log]', entry);
};

export const logError = (type, error, extra = {}) => {
  console.error('[booking-error]', {
    type,
    message: error?.message || 'Unknown error',
    error,
    extra,
    time: new Date().toISOString(),
  });
};