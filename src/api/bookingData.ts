/** Request and response bodies of restful-booker, with the API's own field names. */
export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds: string;
}

/** Response body of POST /booking. */
export interface CreatedBooking {
  bookingid: number;
  booking: Booking;
}

/** A valid booking body; pass only the fields that a test changes. */
export function bookingData(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Jan',
    lastname: 'Novak',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}
