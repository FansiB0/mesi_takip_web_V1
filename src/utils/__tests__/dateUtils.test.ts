import dayjs from 'dayjs';
import { 
  formatDate, 
  formatRange, 
  isSameMonth, 
  getMonthLabel, 
  getCurrentDate,
  getDateFormatFromSettings,
  parseDate,
  getTurkishMonthName,
  isToday,
  isPast,
  isFuture,
  diffInDays,
  diffInMonths,
  diffInYears,
  addDays,
  addMonths
} from '../dateUtils';

// Mock settings for testing
const mockSettings = {
  appearance: {
    dateFormat: 'DD.MM.YYYY'
  }
};

describe('Date Utils Tests', () => {
  describe('formatDate', () => {
    test('formats date with default format', () => {
      const date = '2024-01-15';
      const result = formatDate(date);
      expect(result).toBe('15.01.2024');
    });

    test('formats date with custom format', () => {
      const date = '2024-01-15';
      const result = formatDate(date, 'DD/MM/YYYY');
      expect(result).toBe('15/01/2024');
    });

    test('handles invalid date', () => {
      const result = formatDate('invalid-date');
      expect(result).toBe('');
    });
  });

  describe('formatRange', () => {
    test('formats date range', () => {
      const startDate = '2024-01-15';
      const endDate = '2024-01-20';
      const result = formatRange(startDate, endDate);
      expect(result).toBe('15.01.2024 - 20.01.2024');
    });
  });

  describe('isSameMonth', () => {
    test('returns true for same month and year', () => {
      const date1 = '2024-01-15';
      const date2 = '2024-01-25';
      const result = isSameMonth(date1, date2);
      expect(result).toBe(true);
    });

    test('returns false for different months', () => {
      const date1 = '2024-01-15';
      const date2 = '2024-02-15';
      const result = isSameMonth(date1, date2);
      expect(result).toBe(false);
    });

    test('returns false for different years', () => {
      const date1 = '2024-01-15';
      const date2 = '2025-01-15';
      const result = isSameMonth(date1, date2);
      expect(result).toBe(false);
    });
  });

  describe('getMonthLabel', () => {
    test('returns Turkish month label', () => {
      const result = getMonthLabel('2024-01-15');
      expect(result).toBe('Ocak 2024');
    });

    test('returns month label for month index', () => {
      const result = getMonthLabel(5); // June
      expect(result).toContain('2024'); // Should include current year
    });
  });

  describe('getTurkishMonthName', () => {
    test('returns correct Turkish month names', () => {
      expect(getTurkishMonthName(0)).toBe('Ocak');
      expect(getTurkishMonthName(1)).toBe('Şubat');
      expect(getTurkishMonthName(2)).toBe('Mart');
      expect(getTurkishMonthName(3)).toBe('Nisan');
      expect(getTurkishMonthName(4)).toBe('Mayıs');
      expect(getTurkishMonthName(5)).toBe('Haziran');
      expect(getTurkishMonthName(6)).toBe('Temmuz');
      expect(getTurkishMonthName(7)).toBe('Ağustos');
      expect(getTurkishMonthName(8)).toBe('Eylül');
      expect(getTurkishMonthName(9)).toBe('Ekim');
      expect(getTurkishMonthName(10)).toBe('Kasım');
      expect(getTurkishMonthName(11)).toBe('Aralık');
    });

    test('returns empty string for invalid month index', () => {
      expect(getTurkishMonthName(-1)).toBe('');
      expect(getTurkishMonthName(12)).toBe('');
    });
  });

  describe('parseDate', () => {
    test('parses various date formats', () => {
      const result1 = parseDate('15.01.2024');
      expect(result1?.format('YYYY-MM-DD')).toBe('2024-01-15');

      const result2 = parseDate('15/01/2024');
      expect(result2?.format('YYYY-MM-DD')).toBe('2024-01-15');

      const result3 = parseDate('2024-01-15');
      expect(result3?.format('YYYY-MM-DD')).toBe('2024-01-15');
    });

    test('returns null for invalid date', () => {
      const result = parseDate('invalid-date');
      expect(result).toBeNull();
    });
  });

  describe('getCurrentDate', () => {
    test('returns current date in Turkish format', () => {
      const result = getCurrentDate();
      const expected = dayjs().format('DD.MM.YYYY');
      expect(result).toBe(expected);
    });
  });

  describe('isToday', () => {
    test('returns true for today', () => {
      const today = dayjs().format('YYYY-MM-DD');
      const result = isToday(today);
      expect(result).toBe(true);
    });

    test('returns false for other dates', () => {
      const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
      const result = isToday(yesterday);
      expect(result).toBe(false);
    });
  });

  describe('isPast', () => {
    test('returns true for past dates', () => {
      const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
      const result = isPast(yesterday);
      expect(result).toBe(true);
    });

    test('returns false for future dates', () => {
      const tomorrow = dayjs().add(1, 'day').format('YYYY-MM-DD');
      const result = isPast(tomorrow);
      expect(result).toBe(false);
    });
  });

  describe('isFuture', () => {
    test('returns true for future dates', () => {
      const tomorrow = dayjs().add(1, 'day').format('YYYY-MM-DD');
      const result = isFuture(tomorrow);
      expect(result).toBe(true);
    });

    test('returns false for past dates', () => {
      const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
      const result = isFuture(yesterday);
      expect(result).toBe(false);
    });
  });

  describe('diffInDays', () => {
    test('calculates difference in days', () => {
      const date1 = '2024-01-15';
      const date2 = '2024-01-20';
      const result = diffInDays(date1, date2);
      expect(result).toBe(5);
    });
  });

  describe('diffInMonths', () => {
    test('calculates difference in months', () => {
      const date1 = '2024-01-15';
      const date2 = '2024-06-15';
      const result = diffInMonths(date1, date2);
      expect(result).toBe(5);
    });
  });

  describe('diffInYears', () => {
    test('calculates difference in years', () => {
      const date1 = '2020-01-15';
      const date2 = '2024-01-15';
      const result = diffInYears(date1, date2);
      expect(result).toBe(4);
    });
  });

  describe('addDays', () => {
    test('adds days to a date', () => {
      const date = '2024-01-15';
      const result = addDays(date, 5);
      expect(result.format('YYYY-MM-DD')).toBe('2024-01-20');
    });
  });

  describe('addMonths', () => {
    test('adds months to a date', () => {
      const date = '2024-01-15';
      const result = addMonths(date, 2);
      expect(result.format('YYYY-MM-DD')).toBe('2024-03-15');
    });
  });

  describe('getDateFormatFromSettings', () => {
    test('returns format from settings', () => {
      const result = getDateFormatFromSettings(mockSettings.appearance);
      expect(result).toBe('DD.MM.YYYY');
    });

    test('returns default format when settings are empty', () => {
      const result = getDateFormatFromSettings();
      expect(result).toBe('DD.MM.YYYY');
    });
  });
});