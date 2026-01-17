export default function HotelGrid({ hotel }) {
  return (
    <div className="hotel">
      <div className="stairs">Stairs / Lift</div>

      <div className="floors">
        {[...hotel].reverse().map((floor, i) => (
          <div key={i} className="floor">
            {floor.map(room => (
              <div
                key={room.roomNumber}
                className={`room ${room.booked ? "booked" : ""}`}
              >
                {room.roomNumber}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
