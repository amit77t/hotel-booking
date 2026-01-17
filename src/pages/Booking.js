import { useState } from "react";
import { bookOptimalRooms } from "../utils/bookingUtils";

export default function Booking({ hotel, setHotel }) {
  const [count, setCount] = useState("");
  const [msg, setMsg] = useState("");

  const book = () => {
    const k = Number(count);
    if (k < 1 || k > 5) {
      setMsg("You can book 1–5 rooms only");
      return;
    }

    const rooms = bookOptimalRooms(hotel, k);
    if (!rooms) {
      setMsg("Rooms not available");
      return;
    }

    setHotel(
      hotel.map(f =>
        f.map(r =>
          rooms.find(x => x.roomNumber === r.roomNumber)
            ? { ...r, booked: true }
            : r
        )
      )
    );

    setMsg(`Booked rooms: ${rooms.map(r => r.roomNumber).join(", ")}`);
  };

  return (
    <>
      <h2>Book Rooms</h2>
      <input
        type="number"
        placeholder="No of Rooms"
        value={count}
        onChange={e => setCount(e.target.value)}
      />
      <button onClick={book}>Book</button>
      <p>{msg}</p>
    </>
  );
}
