export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.nghiafullstack.xyz/api';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://nghiafullstack.xyz';

export const SITE = {
  name: 'Nguyễn Trọng Nghĩa',
  shortName: 'Nghia Nguyen',
  role: 'Fullstack Developer',
  email: 'ntn8530@gmail.com',
  phone: '0356 589 821',
  phoneHref: '+84356589821',
  location: 'Hà Nội, Việt Nam',
  github: 'https://github.com/nghiafullstack',
  githubHandle: '@nghiafullstack',
  linkedin:
    'https://www.linkedin.com/in/tr%E1%BB%8Dng-ngh%C4%A9a-nguy%E1%BB%85n-2b0375398/',
  facebook: 'https://www.facebook.com/profile.php?id=61576706315692',
  zalo: 'https://zalo.me/0356589821',
  portrait:
    'https://res.cloudinary.com/degpcodf3/image/upload/v1772154795/501051972_122105995460890210_8548643736104128576_n_ggyxzi.jpg',
} as const;
