import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { of } from 'rxjs';

@Service()
export class BillingService {
    http = inject(HttpClient)
    isEmailAvailable(email: string) {
        return of(true);
        return this.http.get<boolean>(`/api/emails/check-availability?email=${encodeURIComponent(email)}`);
    }
}
