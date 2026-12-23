export default function ElephantMark({
  size = 38,
  variant = 'light',
  decorative = true,
  className = '',
}) {
  const isDark = variant === 'dark';
  const bgFill = isDark ? 'rgba(231, 236, 232, 0.14)' : '#E7ECE8';
  const earStroke = isDark ? '#F7F5F0' : '#132622';
  const trunkStroke = isDark ? '#93C5FD' : '#1D4ED8';
  const eyeFill = isDark ? '#F2996E' : '#AD411A';

  const a11yProps = decorative
    ? { 'aria-hidden': 'true', focusable: 'false' }
    : { role: 'img', 'aria-label': 'Tramigo.AI Elephant Mark' };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      className={className}
      {...a11yProps}
    >
      <rect width="48" height="48" rx="12" fill={bgFill} />
      <path
        d="M21 15C14.5 15 10.5 19.4 10.5 25.4C10.5 30.8 14.2 34.5 19.2 34.5C21.6 34.5 23.4 33.4 24.4 31.8"
        stroke={earStroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 15.5C22.2 13.8 25.6 13.5 28.6 14.8C32.4 16.4 34.4 20.1 34.1 24.5C33.8 28.4 32.1 31.6 33.8 33.6C35.2 35.2 38.4 34.5 39.2 31.5C39.8 29.2 38.6 27.2 36.8 26.8"
        stroke={trunkStroke}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27.2" cy="22.4" r="2.2" fill={eyeFill} />
    </svg>
  );
}
