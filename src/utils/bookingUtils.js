export const travelTime = (rooms) => {
  if (!rooms.length) return 0;
  const first = rooms[0];
  const last = rooms[rooms.length - 1];
  return Math.abs(first.floor - last.floor) * 2 +
         Math.abs(first.position - last.position);
};

export const bookOptimalRooms = (hotel, k) => {
  let best = null;
  let min = Infinity;

  // Same floor
  hotel.forEach(floor => {
    const available = floor.filter(r => !r.booked);
    for (let i = 0; i <= available.length - k; i++) {
      const candidate = available.slice(i, i + k);
      const time = travelTime(candidate);
      if (time < min) {
        min = time;
        best = candidate;
      }
    }
  });

  // Cross floor
  if (!best) {
    const all = hotel.flat().filter(r => !r.booked);
    for (let i = 0; i <= all.length - k; i++) {
      const candidate = all.slice(i, i + k);
      const time = travelTime(candidate);
      if (time < min) {
        min = time;
        best = candidate;
      }
    }
  }

  return best;
};
