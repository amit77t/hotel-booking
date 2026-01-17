import HotelGrid from "../components/HotelGrid";

export default function Home({ hotel }) {
  return (
    <>
      <h2>Hotel Overview</h2>
      <HotelGrid hotel={hotel} />
    </>
  );
}
