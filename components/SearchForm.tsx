import React, { useState } from "react";

type Booking = {
  id: number;
  name: string;
  ticketNumber: string;
  amount: number;
  commission: number;
  date: string;
};

export default function Dashboard() {
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 1,
      name: "Rajesh Kumar",
      ticketNumber: "TKT001234",
      amount: 1500,
      commission: 405,
      date: "2025-11-05"
    },
    {
      id: 2,
      name: "Priya Sharma",
      ticketNumber: "TKT001235",
      amount: 2200,
      commission: 594,
      date: "2025-11-06"
    },
    {
      id: 3,
      name: "Amit Patel",
      ticketNumber: "TKT001236",
      amount: 1800,
      commission: 486,
      date: "2025-11-07"
    }
  ]);

  const totalCommission = bookings.reduce((sum, booking) => sum + booking.commission, 0);
  const totalBookings = bookings.length;

  const handleBookTicket = () => {
    const names = ["Suresh Verma", "Anita Desai", "Vikram Singh", "Meera Reddy", "Karan Mehta"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomAmount = Math.floor(Math.random() * 2000) + 1000;
    const randomCommission = Math.round(randomAmount * 0.27);
    const newTicketNumber = `TKT${String(bookings.length + 1).padStart(6, "0")}`;

    const newBooking: Booking = {
      id: bookings.length + 1,
      name: randomName,
      ticketNumber: newTicketNumber,
      amount: randomAmount,
      commission: randomCommission,
      date: new Date().toISOString().split("T")[0]
    };

    setBookings([newBooking, ...bookings]);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-black">
        Bus Ticket Commission Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4" style={{ borderTopColor: "#004AAD" }}>
          <div className="text-gray-600 text-sm font-semibold uppercase mb-2">
            Total Commission Earned
          </div>
          <div className="text-3xl font-bold text-black">
            ₹{totalCommission.toLocaleString()}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4" style={{ borderTopColor: "#004AAD" }}>
          <div className="text-gray-600 text-sm font-semibold uppercase mb-2">
            Total Bookings
          </div>
          <div className="text-3xl font-bold text-black">
            {totalBookings}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-center">
          <button
            onClick={handleBookTicket}
            className="w-full py-4 rounded-lg text-white font-bold text-lg transition-all hover:opacity-90 shadow-md"
            style={{ background: "#004AAD" }}
          >
            Book a Ticket
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4" style={{ background: "#004AAD" }}>
          <h2 className="text-2xl font-bold text-white">
            Booking List
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Ticket No
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Passenger Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">
                  Commission
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black">
                    {booking.ticketNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                    {booking.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                    {booking.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-black">
                    ₹{booking.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold" style={{ color: "#004AAD" }}>
                    ₹{booking.commission.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {bookings.length === 0 && (
          <div className="px-6 py-12 text-center text-gray-500">
            No bookings yet. Click "Book a Ticket" to add one.
          </div>
        )}
      </div>
    </div>
  );
}
