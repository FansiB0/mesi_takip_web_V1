import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import 'dayjs/locale/tr';

// Extend dayjs with all required plugins
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(localizedFormat);
dayjs.extend(customParseFormat);
dayjs.extend(advancedFormat);

// Set default locale to Turkish
dayjs.locale('tr');

/**
 * Default date format for Turkish locale
 */
const DEFAULT_DATE_FORMAT = 'DD.MM.YYYY';

/**
 * Turkish month names for getMonthLabel function
 */
const TURKISH_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];

/**
 * Format a date using the provided format string or default Turkish format
 * @param date - Date to format (string, Date, or dayjs object)
 * @param format - Optional format string, defaults to DD.MM.YYYY
 * @returns Formatted date string
 */
export const formatDate = (
  date: string | Date | dayjs.Dayjs, 
  format?: string
): string => {
  const dayjsDate = dayjs(date);
  if (!dayjsDate.isValid()) return '';
  
  return dayjsDate.format(format || DEFAULT_DATE_FORMAT);
};

/**
 * Format a date range (startDate to endDate)
 * @param startDate - Start date
 * @param endDate - End date  
 * @param format - Optional format string
 * @returns Formatted date range string
 */
export const formatRange = (
  startDate: string | Date | dayjs.Dayjs,
  endDate: string | Date | dayjs.Dayjs,
  format?: string
): string => {
  const start = dayjs(startDate);
  const end = dayjs(endDate);
  
  if (!start.isValid() || !end.isValid()) return '';
  
  const startFormatted = formatDate(start, format);
  const endFormatted = formatDate(end, format);
  
  return `${startFormatted} - ${endFormatted}`;
};

/**
 * Check if two dates are in the same month and year
 * @param date1 - First date
 * @param date2 - Second date
 * @returns True if dates are in the same month
 */
export const isSameMonth = (
  date1: string | Date | dayjs.Dayjs,
  date2: string | Date | dayjs.Dayjs
): boolean => {
  const d1 = dayjs(date1);
  const d2 = dayjs(date2);
  
  if (!d1.isValid() || !d2.isValid()) return false;
  
  return d1.isSame(d2, 'month') && d1.isSame(d2, 'year');
};

/**
 * Get month label in Turkish format (e.g., "Ocak 2024")
 * @param date - Date to get month label from
 * @param year - Optional year override
 * @returns Turkish month name with year
 */
export const getMonthLabel = (
  date?: string | Date | dayjs.Dayjs | number,
  year?: number
): string => {
  let targetDate: dayjs.Dayjs;
  
  if (typeof date === 'number') {
    // If first param is number, assume it's month index and use provided year or current year
    const currentYear = year || dayjs().year();
    targetDate = dayjs().year(currentYear).month(date);
  } else {
    // If date provided, extract month and year
    targetDate = date ? dayjs(date) : dayjs();
  }
  
  if (!targetDate.isValid()) return '';
  
  const monthIndex = targetDate.month();
  const yearValue = targetDate.year();
  
  return `${TURKISH_MONTHS[monthIndex]} ${yearValue}`;
};

/**
 * Get Turkish month name by index
 * @param monthIndex - Month index (0-11)
 * @returns Turkish month name
 */
export const getTurkishMonthName = (monthIndex: number): string => {
  if (monthIndex < 0 || monthIndex > 11) return '';
  return TURKISH_MONTHS[monthIndex];
};

/**
 * Parse a date string with support for multiple formats
 * @param dateString - Date string to parse
 * @param formats - Array of formats to try (optional)
 * @returns dayjs object or null if invalid
 */
export const parseDate = (
  dateString: string, 
  formats?: string[]
): dayjs.Dayjs | null => {
  const defaultFormats = [
    'DD.MM.YYYY',
    'DD/MM/YYYY', 
    'YYYY-MM-DD',
    'DD-MM-YYYY',
    'DD.MM.YYYY HH:mm',
    'DD/MM/YYYY HH:mm',
    'YYYY-MM-DD HH:mm'
  ];
  
  const formatsToTry = formats || defaultFormats;
  
  for (const format of formatsToTry) {
    const parsed = dayjs(dateString, format, true);
    if (parsed.isValid()) {
      return parsed;
    }
  }
  
  // Fallback to default parsing
  const fallback = dayjs(dateString);
  return fallback.isValid() ? fallback : null;
};

/**
 * Get current date in Turkish format
 * @param format - Optional format string
 * @returns Current date formatted
 */
export const getCurrentDate = (format?: string): string => {
  return formatDate(dayjs(), format);
};

/**
 * Get start and end of month
 * @param date - Date or month index
 * @param year - Optional year (required if first param is month index)
 * @returns Object with start and end of month
 */
export const getMonthBounds = (
  date?: string | Date | dayjs.Dayjs | number,
  year?: number
): { start: dayjs.Dayjs; end: dayjs.Dayjs } => {
  let targetDate: dayjs.Dayjs;
  
  if (typeof date === 'number') {
    // If first param is number, assume it's month index
    const currentYear = year || dayjs().year();
    targetDate = dayjs().year(currentYear).month(date).date(1);
  } else {
    targetDate = date ? dayjs(date).date(1) : dayjs().date(1);
  }
  
  if (!targetDate.isValid()) {
    targetDate = dayjs().date(1);
  }
  
  const start = targetDate.startOf('month');
  const end = targetDate.endOf('month');
  
  return { start, end };
};

/**
 * Check if a date is today
 * @param date - Date to check
 * @returns True if date is today
 */
export const isToday = (date: string | Date | dayjs.Dayjs): boolean => {
  return dayjs(date).isSame(dayjs(), 'day');
};

/**
 * Check if a date is in the past
 * @param date - Date to check
 * @returns True if date is in the past
 */
export const isPast = (date: string | Date | dayjs.Dayjs): boolean => {
  return dayjs(date).isBefore(dayjs(), 'day');
};

/**
 * Check if a date is in the future
 * @param date - Date to check
 * @returns True if date is in the future
 */
export const isFuture = (date: string | Date | dayjs.Dayjs): boolean => {
  return dayjs(date).isAfter(dayjs(), 'day');
};

/**
 * Add days to a date
 * @param date - Base date
 * @param days - Number of days to add
 * @returns New date with added days
 */
export const addDays = (
  date: string | Date | dayjs.Dayjs,
  days: number
): dayjs.Dayjs => {
  return dayjs(date).add(days, 'day');
};

/**
 * Add months to a date
 * @param date - Base date
 * @param months - Number of months to add
 * @returns New date with added months
 */
export const addMonths = (
  date: string | Date | dayjs.Dayjs,
  months: number
): dayjs.Dayjs => {
  return dayjs(date).add(months, 'month');
};

/**
 * Get difference in days between two dates
 * @param date1 - First date
 * @param date2 - Second date
 * @returns Difference in days
 */
export const diffInDays = (
  date1: string | Date | dayjs.Dayjs,
  date2: string | Date | dayjs.Dayjs
): number => {
  return dayjs(date1).diff(dayjs(date2), 'day');
};

/**
 * Get difference in months between two dates
 * @param date1 - First date
 * @param date2 - Second date
 * @returns Difference in months
 */
export const diffInMonths = (
  date1: string | Date | dayjs.Dayjs,
  date2: string | Date | dayjs.Dayjs
): number => {
  return dayjs(date1).diff(dayjs(date2), 'month');
};

/**
 * Get difference in years between two dates
 * @param date1 - First date
 * @param date2 - Second date
 * @returns Difference in years
 */
export const diffInYears = (
  date1: string | Date | dayjs.Dayjs,
  date2: string | Date | dayjs.Dayjs
): number => {
  return dayjs(date1).diff(dayjs(date2), 'year');
};

/**
 * Format currency with Turkish Lira symbol
 * @param amount - Amount to format
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number): string => {
  return `${amount.toLocaleString('tr-TR')} ₺`;
};

/**
 * Get date format from settings or default
 * @param settingsAppearance - Settings appearance object containing dateFormat
 * @returns Date format string
 */
export const getDateFormatFromSettings = (
  settingsAppearance?: { dateFormat?: string }
): string => {
  return settingsAppearance?.dateFormat || DEFAULT_DATE_FORMAT;
};