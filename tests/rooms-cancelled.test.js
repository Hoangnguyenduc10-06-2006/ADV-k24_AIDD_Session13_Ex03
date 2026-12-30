import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startServer} from './server-helper.js';

let server;
before(async () => { server = await startServer(); });
after(async () => { await server.stop(); });

test('lịch đã hủy không còn xuất hiện trong bookedSlots của GET /api/rooms?date=...', async () => {
  const createRes = await server.api('/api/bookings', {
    method: 'POST',
    body: JSON.stringify({
      roomId: 1,
      owner: 'Nam',
      title: 'Họp sẽ hủy',
      date: '2099-11-10',
      startTime: '09:00',
      endTime: '10:00',
    }),
  });
  assert.equal(createRes.status, 201);

  const listRes = await server.api('/api/bookings?owner=Nam');
  const created = listRes.body.find((b) => b.date === '2099-11-10' && b.title === 'Họp sẽ hủy');

  const cancelRes = await server.api(`/api/bookings/${created.id}/cancel`, {
    method: 'PATCH',
    body: JSON.stringify({scope: 'single'}),
  });
  assert.equal(cancelRes.status, 200);

  const roomsRes = await server.api('/api/rooms?date=2099-11-10');
  assert.equal(roomsRes.status, 200);
  const room1 = roomsRes.body.find((r) => r.id === 1);
  assert.deepEqual(room1.bookedSlots, []);
});
