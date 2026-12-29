// Server dates are 'YYYY-MM-DD HH:mm:ss' in Pakistan time; format them without timezone conversion.
const parse = (value) => new Date(`${value.replace(' ', 'T')}Z`);
const make = (options) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options });
const day = make({ day: 'numeric', month: 'short', year: 'numeric' });
const time = make({ hour: '2-digit', minute: '2-digit', hour12: true });

export const formatDate = (value) => day.format(parse(value));
export const formatDateTime = (value) => `${day.format(parse(value))} · ${time.format(parse(value)).toUpperCase()} PKT`;
export const formatPrice = (price) => (Number(price) > 0 ? `PKR ${Number(price).toLocaleString('en-PK')}` : 'Free Entry');
export const label = (word) => word.charAt(0).toUpperCase() + word.slice(1);
