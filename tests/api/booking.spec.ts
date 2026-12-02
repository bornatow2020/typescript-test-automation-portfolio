import { bookingData, type Booking, type CreatedBooking } from '../../src/api/bookingData';
import { expect, test } from './fixtures';

test.describe('Booking API', { tag: '@api' }, () => {
  test('health check', async ({ booker }) => {
    const response = await booker.ping();

    expect(response.status()).toBe(201);
  });

  const bookings: { name: string; booking: Booking }[] = [
    { name: 'default booking', booking: bookingData() },
    { name: 'zero price, no deposit', booking: bookingData({ totalprice: 0, depositpaid: false }) },
    { name: 'other needs', booking: bookingData({ additionalneeds: 'Late checkout' }) },
  ];

  for (const { name, booking } of bookings) {
    test(`created booking can be read back: ${name}`, async ({ booker, createdBookings }) => {
      const createResponse = await booker.createBooking(booking);
      expect(createResponse.status()).toBe(200);
      const created = (await createResponse.json()) as CreatedBooking;
      createdBookings.push(created.bookingid);
      expect(created.booking).toEqual(booking);

      const getResponse = await booker.getBooking(created.bookingid);
      expect(getResponse.status()).toBe(200);
      expect(await getResponse.json()).toEqual(booking);
    });
  }

  test('delete without a token is rejected', async ({ booker, createdBookings }) => {
    const createResponse = await booker.createBooking(bookingData());
    expect(createResponse.status()).toBe(200);
    const { bookingid } = (await createResponse.json()) as CreatedBooking;
    createdBookings.push(bookingid);

    const response = await booker.deleteBooking(bookingid);

    expect(response.status()).toBe(403);
  });
});
