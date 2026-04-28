import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaCalendarAlt, FaChalkboardTeacher, FaClock, FaUserGraduate } from "react-icons/fa";

const API =
  "https://mini-class-scheduling-and-dashboard-system-production.up.railway.app/api";

function App() {
  const [slots, setSlots] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [teacherName, setTeacherName] = useState("Teacher");
  const [totalSlots, setTotalSlots] = useState(0);
  const [teacherForm, setTeacherForm] = useState({ slotDate: "", startTime: "" });
  const [studentForm, setStudentForm] = useState({ studentName: "", slotId: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [allRes, availableRes] = await Promise.all([
        axios.get(`${API}/slots`),
        axios.get(`${API}/slots/available`),
      ]);
      setSlots(allRes.data.slots || []);
      setTeacherName(allRes.data.teacherName || "Teacher");
      setTotalSlots(allRes.data.totalSlots || 0);
      setAvailableSlots(availableRes.data.slots || []);
    } catch (error) {
      setMessage({ type: "error", text: error?.response?.data?.message || "API connection failed" });
    }
  };

  const dashboardStats = useMemo(
    () => [
      { title: "Teacher", value: teacherName, icon: <FaChalkboardTeacher className="text-primary text-2xl" /> },
      { title: "Total Slots", value: totalSlots, icon: <FaCalendarAlt className="text-secondary text-2xl" /> },
      { title: "Available", value: availableSlots.length, icon: <FaClock className="text-accent text-2xl" /> },
    ],
    [teacherName, totalSlots, availableSlots.length],
  );

  const handleCreateSlot = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });
    try {
      await axios.post(`${API}/slots`, teacherForm);
      setMessage({ type: "success", text: "Slot created successfully." });
      setTeacherForm({ slotDate: "", startTime: "" });
      await fetchData();
    } catch (error) {
      setMessage({ type: "error", text: error?.response?.data?.message || "Failed to create slot" });
    } finally {
      setLoading(false);
    }
  };

  const handleBookSlot = async (e) => {
    e.preventDefault();
    if (!studentForm.slotId) {
      setMessage({ type: "error", text: "Please select a slot to book" });
      return;
    }
    setLoading(true);
    setMessage({ type: "", text: "" });
    try {
      await axios.patch(`${API}/slots/${studentForm.slotId}/book`, {
        studentName: studentForm.studentName,
      });
      setMessage({ type: "success", text: "Slot booked successfully." });
      setStudentForm({ studentName: "", slotId: "" });
      await fetchData();
    } catch (error) {
      setMessage({ type: "error", text: error?.response?.data?.message || "Failed to book slot" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-base-200 via-base-100 to-base-300 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="text-center" data-aos="fade-down">
          <h1 className="text-4xl font-bold text-primary">Mini Class Scheduling & Dashboard</h1>
          <p className="mt-3 text-base-content/70">Teacher can create 15-minute slots and students can book instantly.</p>
        </div>

        {message.text && (
          <div className={`alert ${message.type === "error" ? "alert-error" : "alert-success"}`} data-aos="zoom-in">
            <span>{message.text}</span>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {dashboardStats.map((item) => (
            <div key={item.title} className="card bg-base-100 shadow-xl" data-aos="fade-up">
              <div className="card-body">
                <div className="flex items-center justify-between">
                  <h2 className="card-title text-base">{item.title}</h2>
                  {item.icon}
                </div>
                <p className="text-2xl font-bold">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card bg-base-100 shadow-2xl" data-aos="fade-right">
            <div className="card-body">
              <h2 className="card-title">Teacher Dashboard</h2>
              <form onSubmit={handleCreateSlot} className="space-y-3">
                <input
                  type="date"
                  className="input input-bordered w-full"
                  value={teacherForm.slotDate}
                  onChange={(e) => setTeacherForm({ ...teacherForm, slotDate: e.target.value })}
                  required
                />
                <input
                  type="time"
                  className="input input-bordered w-full"
                  value={teacherForm.startTime}
                  onChange={(e) => setTeacherForm({ ...teacherForm, startTime: e.target.value })}
                  required
                />
                <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                  {loading ? "Processing..." : "Add 15-Minute Slot"}
                </button>
              </form>
            </div>
          </div>

          <div className="card bg-base-100 shadow-2xl" data-aos="fade-left">
            <div className="card-body">
              <h2 className="card-title">Student Booking</h2>
              <form onSubmit={handleBookSlot} className="space-y-3">
                <div className="relative">
                  <FaUserGraduate className="absolute left-3 top-3 text-base-content/40" />
                  <input
                    type="text"
                    placeholder="Student Name"
                    className="input input-bordered w-full pl-10"
                    value={studentForm.studentName}
                    onChange={(e) => setStudentForm({ ...studentForm, studentName: e.target.value })}
                    required
                  />
                </div>
                <select
                  className="select select-bordered w-full"
                  value={studentForm.slotId}
                  onChange={(e) => setStudentForm({ ...studentForm, slotId: e.target.value })}
                  required
                >
                  <option value="">Select available slot</option>
                  {availableSlots.map((slot) => (
                    <option key={slot._id} value={slot._id}>
                      {slot.slotDate} | {slot.startTime} - {slot.endTime}
                    </option>
                  ))}
                </select>
                <button type="submit" className="btn btn-secondary w-full" disabled={loading}>
                  {loading ? "Processing..." : "Book Slot"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl" data-aos="fade-up">
          <div className="card-body">
            <h2 className="card-title">All Slots</h2>
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Booked By</th>
                  </tr>
                </thead>
                <tbody>
                  {slots.map((slot) => (
                    <tr key={slot._id}>
                      <td>{slot.slotDate}</td>
                      <td>{slot.startTime} - {slot.endTime}</td>
                      <td>
                        <span className={`badge ${slot.status === "available" ? "badge-success" : "badge-warning"}`}>
                          {slot.status}
                        </span>
                      </td>
                      <td>{slot.bookedBy || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
