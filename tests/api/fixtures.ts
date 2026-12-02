import { test as base } from '@playwright/test';
import { BookerClient } from '../../src/api/BookerClient';
import { settings } from '../../src/settings';

type TestFixtures = {
  /** Client on the test's own request context, which uses the project's baseURL. */
  booker: BookerClient;
  /** Ids of bookings the test created; they are deleted after the test. */
  createdBookings: number[];
};

type WorkerFixtures = {
  /** One auth token per worker process, shared by its tests. */
  authToken: string;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
  authToken: [
    async ({ playwright }, use) => {
      // A worker fixture cannot use the test-scoped `request` fixture, so it opens its own context.
      const request = await playwright.request.newContext({ baseURL: settings.apiBaseUrl });
      const response = await new BookerClient(request).createToken(settings.bookerUsername, settings.bookerPassword);
      const body = (await response.json()) as { token?: string };
      await request.dispose();
      if (!body.token) {
        throw new Error(`Could not get an auth token: ${response.status()} ${JSON.stringify(body)}`);
      }
      await use(body.token);
    },
    { scope: 'worker' },
  ],

  booker: async ({ request }, use) => {
    await use(new BookerClient(request));
  },

  createdBookings: async ({ booker, authToken }, use) => {
    const bookingIds: number[] = [];
    await use(bookingIds);
    // Clean up, so that the shared demo API stays tidy.
    for (const bookingId of bookingIds) {
      await booker.deleteBooking(bookingId, authToken);
    }
  },
});

export { expect } from '@playwright/test';
