import { HTTP_INTERCEPTORS, HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from "@angular/common/http";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    let token: string | null = null;

  if (typeof window !== 'undefined') { // Only in browser
    token = localStorage.getItem('token');
  }
    if (token) {
        const cloned = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        })
        return next(cloned);
    }
    return next(req);


}