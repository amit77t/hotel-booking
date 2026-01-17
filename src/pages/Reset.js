import { generateHotel } from "../data/hotelData";

export default function Reset({ setHotel }) {
  const reset = () => {
    setHotel(generateHotel());
  };

  return (
    <>
      <h2>Reset Hotel</h2>
      <button onClick={reset}>Reset All</button>
    </>
  );
}
