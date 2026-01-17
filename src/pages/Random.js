export default function Random({ setHotel }) {
  const generate = () => {
    setHotel(prevHotel =>
      prevHotel.map(floor =>
        floor.map(room => ({
          ...room,
          booked: Math.random() < 0.4
        }))
      )
    );
  };

  return (
    <>
      <h2>Random Occupancy</h2>
      <button onClick={generate}>Generate</button>
    </>
  );
}
