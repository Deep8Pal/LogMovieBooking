import "./App.css";
import CinemaSeatBooking from "./Components/cinema-seat-booking";

function App() {
  return (
    <CinemaSeatBooking
      layout={{
        rows: 8,
        seatPerRow: 12,
        aislePosition: 5,
      }}
      setTypes={{
        regular: { name: "Regular", price: 150, rows: [0, 1, 2] },
        premiun: { name: "Regular", price: 150, rows: [3, 4, 5] },
        vip: { name: "Regular", price: 150, rows: [6, 7] },
      }}
      bookedSeats={["C4", "C5"]}
      onBookingComplete={(booking) => console.log(booking)}
    />
  );
}

export default App;
