import { test, expect } from '@playwright/test';
import { bookingData } from '../fixtures/booking-data';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test.describe('Restful Booker API Tests', () => {

  test('API_001 - Create booking', async ({ request }) => {

    const response = await request.post(
      `${BASE_URL}/booking`,
      {
        data: bookingData,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.booking.firstname)
      .toBe(bookingData.firstname);

    expect(responseBody.booking.lastname)
      .toBe(bookingData.lastname);

    expect(responseBody.booking.totalprice)
      .toBe(bookingData.totalprice);

    expect(responseBody.bookingid).toBeTruthy();

    console.log('Booking ID:', responseBody.bookingid);
  });

});
