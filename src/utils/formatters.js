import dayjs from 'dayjs';
import { SLOT_MINUTES, START_HOUR, END_HOUR } from './constants';

export const formatTime = (value) => dayjs(value).format('hh:mm A');
export const formatDate = (value) => dayjs(value).format('ddd, MMM D');

export const buildTimeSlots = () => {
  const slots = [];
  let current = dayjs().hour(START_HOUR).minute(0).second(0).millisecond(0);
  const end = dayjs().hour(END_HOUR).minute(0).second(0).millisecond(0);

  while (current.isBefore(end) || current.isSame(end)) {
    slots.push(current);
    current = current.add(SLOT_MINUTES, 'minute');
  }

  return slots;
};

export const minutesFromStart = (value) => {
  const start = dayjs(value).hour(START_HOUR).minute(0).second(0).millisecond(0);
  return dayjs(value).diff(start, 'minute');
};