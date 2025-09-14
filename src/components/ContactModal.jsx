// src/components/ContactModal.jsx
import React from "react";
import { Dialog } from "primereact/dialog";

const ContactModal = ({ visible, onHide, doctor }) => {
    return (
        <Dialog
            visible={visible}
            onHide={onHide}
            className="w-full max-w-lg mx-4 z-[20]"
            showHeader={false}
            modal
            blockScroll
        >
            <div className="bg-white rounded-2xl p-6 shadow-2xl">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                    Book Appointment
                </h2>
                {doctor && (
                    <p className="text-gray-600 mb-4">
                        With Dr. <span className="font-semibold">{doctor.name}</span>
                    </p>
                )}
                <form className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Your Name"
                        className="border border-gray-300 rounded-lg px-4 py-2"
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                        className="border border-gray-300 rounded-lg px-4 py-2"
                    />
                    <input
                        type="tel"
                        placeholder="Your Phone"
                        className="border border-gray-300 rounded-lg px-4 py-2"
                    />
                    <button
                        type="submit"
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </Dialog>
    );
};

export default ContactModal;
