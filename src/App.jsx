import { Routes, Route } from "react-router";

import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import MedicalFieldPage from "./pages/MedicalFieldPage";
import ConsultationRoomPage from "./pages/ConsultationRoomPage";
import MemberPage from "./pages/MemberPage";
import PractitionerPage from "./pages/PractitionerPage";
import PractitionerDetailPage from "./pages/PractitionerDetailPage";
import BookingPage from "./pages/BookingPage";
import BookingFormPage from "./pages/BookingFormPage";
import BookingDetailPage from "./pages/BookingDetailPage";
import MemberHistoryPage from "./pages/MemberHistoryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>

        <Route index element={<HomePage />} />
        <Route path="medical-fields" element={<MedicalFieldPage />} />
        <Route path="consultation-rooms" element={<ConsultationRoomPage />} />
        <Route path="members" element={<MemberPage />} />
        <Route path="practitioners" element={<PractitionerPage />} />
        <Route path="practitioners/:id" element={<PractitionerDetailPage />} />
        <Route path="/bookings" element={<BookingPage />} />
        <Route path="/bookings/:id" element={<BookingDetailPage />} />
        <Route path="bookings/new" element={<BookingFormPage />} />
        <Route path="/members/:memberNumber/consultation-notes" element={<MemberHistoryPage />} />


        <Route path="*" element={<NotFoundPage />} />

      </Route>
    </Routes>
  );
}

export default App;