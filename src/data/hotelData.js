export const generateHotel = () => {
  const floors = [];
  for (let f = 1; f <= 10; f++) {
    const rooms = [];
    const count = f === 10 ? 7 : 10;

    for (let i = 1; i <= count; i++) {
      rooms.push({
        roomNumber: f === 10 ? 1000 + i : f * 100 + i,
        floor: f,
        position: i,
        booked: false
      });
    }
    floors.push(rooms);
  }
  return floors;
};
