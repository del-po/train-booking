import { HttpInterceptorFn } from '@angular/common/http';
import { API_KEY } from '../constants/api-key';

// ენდფოინთები, რომლებსაც სჭირდება Bearer ტოკენი (მხოლოდ შესული მომხმარებლისთვის)
const PROTECTED_ENDPOINTS = ['/api/bookings', '/api/users'];

export const apiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  // API key ყველა მოთხოვნას სჭირდება
  const headers: Record<string, string> = { 'X-STEP-KEY': API_KEY };

  // ვამოწმებთ, არის თუ არა მოთხოვნის მისამართი დაცული ენდფოინთების მასივში
  const needsToken = PROTECTED_ENDPOINTS.some((endpoint) => req.url.includes(endpoint));

  // ტოკენი localStorage-დან (არსებობს მხოლოდ შესვლის შემდეგ)
  const token = localStorage.getItem('accessToken');

  // Bearer ტოკენს ვამატებთ მხოლოდ დაცულ ენდფოინთებზე
  if (needsToken && token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const reqWithKey = req.clone({ setHeaders: headers });

  return next(reqWithKey);
};
