import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import {
  FaStar,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaPhone,
  FaEnvelope,
  FaGraduationCap,
  FaAward,
  FaLanguage,
  FaClock,
  FaUserMd,
  FaCertificate,
} from "react-icons/fa";
import ContactModal from "./ContactModal";

export const DoctorModal = ({ doctor, visible, onHide }) => {
  if (!doctor) return null;

  const [contactVisible, setContactVisible] = useState(false);

  return (
    <Dialog
      visible={visible}
      onHide={onHide}
      className="w-full max-w-6xl mx-4 z-[10]"
      showHeader={false}
      modal
      blockScroll
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-gray-50 px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-200">
          <div className="text-center sm:text-left">
            <p className="text-gray-600 text-sm">Ready to book an appointment?</p>
            <p className="font-semibold text-gray-800">
              Call now or book online
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onHide}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => setContactVisible(true)}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg"
            >
              Book Appointment Now
            </button>
          </div>
        </div>
      </div>

      <ContactModal
        visible={contactVisible}
        onHide={() => setContactVisible(false)}
        doctor={doctor}
      />
    </Dialog>
  );
};
