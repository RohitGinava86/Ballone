import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class UrlService {
  public readonly baseUrl: string = 'http://localhost:1002/booking-service-api-local';
  public readonly UserLoginAPI: string = this.baseUrl + '/user/login';
}
