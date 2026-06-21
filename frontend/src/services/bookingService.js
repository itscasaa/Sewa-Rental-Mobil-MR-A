import api from "./api";

// Handles test drive requests and booking submissions.
// Backed by backend/api/booking.php — see docs/BACKEND_API_GUIDE.md.

export async function submitTestDriveRequest(payload) {
  // payload: { carId, customerName, phone, email, preferredDate, preferredTime, message }
  try {
    const { data } = await api.post("/api/booking.php", payload);
    return data;
  } catch (error) {
    console.error("submitTestDriveRequest failed:", error.message);
    throw error;
  }
}

export async function submitContactForm(payload) {
  // payload: { name, email, phone, subject, message }
  try {
    const { data } = await api.post("/api/contact.php", payload);
    return data;
  } catch (error) {
    console.error("submitContactForm failed:", error.message);
    throw error;
  }
}
