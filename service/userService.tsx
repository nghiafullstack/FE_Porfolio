// import fetchData from '../lib/fetchData';
// // Import các interface ông đã định nghĩa vào đây
// import { UserRequest, UserResponse, LoginRequest, AuthResponse } from '../type/user';

// const userService = {
//   register: (data: UserRequest): Promise<UserResponse> => {
//     return fetchData.post('/auth/register', data);
//   },

//   login: async (data: LoginRequest): Promise<AuthResponse> => {
//     const response: AuthResponse = await fetchData.post('/auth/login', data);
//     // Lưu token vào localStorage để fetchData tự đính vào header Authorization
//     if (response.accessToken) {
//       localStorage.setItem('access_token', response.accessToken);
//     }
//     return response;
//   },

//   getMe: (): Promise<UserResponse> => {
//     return fetchData.get('/auth/me');
//   },

//   logout: async (): Promise<void> => {
//     await fetchData.post('/auth/logout');
//     localStorage.removeItem('access_token');
//   }
// };

// export default userService;
