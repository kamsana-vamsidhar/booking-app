import { bookingApi } from './api';

export const loginForAssessment = async () => {
  const payload = {
    email: 'react@hipster-inc.com',
    password: 'React@123',
    key_pass: '07ba959153fe7eec778361bf42079439',
  };

  const response = await bookingApi.login(payload);
  const token = response?.data?.token || response?.data?.data?.token || '';

  if (token) {
    localStorage.setItem('booking_token', token);
  }

  return token;
};