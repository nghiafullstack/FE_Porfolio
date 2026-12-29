export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'https://api.nghiafullstack.xyz/api'
).replace(/\/+$/, '');

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://nghiafullstack.xyz').replace(
  /\/+$/,
  ''
);

export const GA_MEASUREMENT_ID = 'G-CG26SFBGYE';

export const SITE = {
  name: 'Nguyễn Trọng Nghĩa',
  role: 'Fullstack Developer',
  email: 'ntn8530@gmail.com',
  phone: '0356 589 821',
  phoneHref: '+84356589821',
  location: 'Hà Nội, Việt Nam',
  github: 'https://github.com/nghiafullstack',
  linkedin: 'https://www.linkedin.com/in/tr%E1%BB%8Dng-ngh%C4%A9a-nguy%E1%BB%85n-2b0375398/',
  facebook: 'https://www.facebook.com/profile.php?id=61576706315692',
  zalo: 'https://zalo.me/0356589821',
} as const;
