import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { Booking } from './bookingData';

/**
 * Thin client for the restful-booker REST API.
 * API documentation: https://restful-booker.herokuapp.com/apidoc/index.html
 * It only sends requests and returns the responses, so that the tests themselves
 * decide what to assert. Paths are relative to the request context's baseURL.
 */
export class BookerClient {
  constructor(private readonly request: APIRequestContext) {}

  ping(): Promise<APIResponse> {
    return this.request.get('/ping');
  }

  createToken(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth', { data: { username, password } });
  }

  createBooking(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  getBooking(bookingId: number): Promise<APIResponse> {
    return this.request.get(`/booking/${bookingId}`);
  }

  deleteBooking(bookingId: number, token?: string): Promise<APIResponse> {
    // restful-booker expects the token as a cookie.
    const headers = token ? { Cookie: `token=${token}` } : undefined;
    return this.request.delete(`/booking/${bookingId}`, { headers });
  }
}
