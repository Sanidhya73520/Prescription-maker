import React, { useState, useRef } from "react";
import html2pdf from "html2pdf.js";
import { QRCodeCanvas } from "qrcode.react";
import SignatureCanvas from "react-signature-canvas";



export default function PrescriptionMaker() {
  
  const [formData, setFormData] = useState({
    hospitalName: "Fortis Healthcare",
    hospitalAddress: "Shalimar Bagh, New Delhi",
    hospitalContact: "084483 39575",
    hospitalEmail: "reachus@fortishealthcare.com",
    hospitalWebsite: "www.fortishealthcare.com",
    doctorName: "Dr. Ayushman Sharma",
    specialization: "Cardiologist",
    qualification: "MBBS, MD",
    regNo: "REG-647120",
    patientName: "",
    age: "",
    gender: "",
    bloodGroup: "",
    patientID: "",
    contact: "",
    address: "",
    diagnosis: "",
    medicines: [{ name: "", dosage: "", duration: "", notes: "" }],
    instructions: "",
    followUp: "",
    emergencyContact: "+91 777-888-999",
  });

  const sigRef = useRef(null);
  const previewRef = useRef();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMedicineChange = (index, field, value) => {
    const updated = [...formData.medicines];
    updated[index][field] = value;
    setFormData({ ...formData, medicines: updated });
  };

  const addMedicine = () => {
    setFormData({
      ...formData,
      medicines: [...formData.medicines, { name: "", dosage: "", duration: "", notes: "" }],
    });
  };

  const downloadPDF = () => {
    const signatureImage = sigRef.current
      ? sigRef.current.getCanvas().toDataURL("image/png")
      : null;

    if (signatureImage) {
      const signatureElement = document.getElementById("doctor-signature");
      signatureElement.src = signatureImage;
      signatureElement.style.display = "block";
    }

    const element = previewRef.current;
    if (!element) {
      alert("Preview not ready yet!");
      return;
    }

    const options = {
      margin: 0.5,
      filename: "Prescription.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, logging: true, useCORS: true },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(options).from(element).save();
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4" style={{ backgroundColor: "#eff6ff" }}>
      
      {/* --- FORM --- */}
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-3xl mb-8" style={{ boxShadow: "0 10px 15px rgba(0,0,0,0.1)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#1d4ed8" }}>Prescription Form</h2>

        {/* Patient Info */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input className="border p-2 rounded" name="patientName" placeholder="Patient Name" onChange={handleChange} />
          <input className="border p-2 rounded" name="age" placeholder="Age" onChange={handleChange} />
          <input className="border p-2 rounded" name="gender" placeholder="Gender" onChange={handleChange} />
          <input className="border p-2 rounded" name="bloodGroup" placeholder="Blood Group" onChange={handleChange} />
          <input className="border p-2 rounded" name="patientID" placeholder="Patient ID" onChange={handleChange} />
          <input className="border p-2 rounded" name="contact" placeholder="Contact" onChange={handleChange} />
          <input className="border p-2 rounded col-span-2" name="address" placeholder="Address" onChange={handleChange} />
        </div>

        {/* Diagnosis */}
        <textarea className="border p-2 rounded w-full mb-4" name="diagnosis" placeholder="Diagnosis / Complaints" onChange={handleChange} />

        {/* Medicines */}
        <h3 className="text-lg font-semibold mb-2" style={{ color: "#2563eb" }}>Medicines</h3>
        {formData.medicines.map((med, idx) => (
          <div key={idx} className="grid grid-cols-4 gap-2 mb-2">
            <input className="border p-2 rounded" placeholder="Name" onChange={(e) => handleMedicineChange(idx, "name", e.target.value)} />
            <input className="border p-2 rounded" placeholder="Dosage" onChange={(e) => handleMedicineChange(idx, "dosage", e.target.value)} />
            <input className="border p-2 rounded" placeholder="Duration" onChange={(e) => handleMedicineChange(idx, "duration", e.target.value)} />
            <input className="border p-2 rounded" placeholder="Notes" onChange={(e) => handleMedicineChange(idx, "notes", e.target.value)} />
          </div>
        ))}
        <button onClick={addMedicine} className="text-white px-3 py-1 rounded" style={{ backgroundColor: "#2563eb" }}>+ Add Medicine</button>

        {/* Instructions */}
        <textarea className="border p-2 rounded w-full mt-4" name="instructions" placeholder="Instructions (Before/After food, lifestyle advice, etc.)" onChange={handleChange} />

        {/* Follow-up */}
        <input className="border p-2 rounded w-full mt-4" name="followUp" placeholder="Follow-up / Next Visit" onChange={handleChange} />

        {/* Signature */}
        <div className="mt-4">
          <p className="font-semibold mb-2" style={{ color: "#1d4ed8" }}>Doctor's Signature</p>
          <SignatureCanvas ref={sigRef} penColor="blue" canvasProps={{ width: 300, height: 100, className: "border rounded" }} />
        </div>
      </div>

      {/* --- PROFESSIONAL PREVIEW --- */}
      <div
        ref={previewRef}
        className="bg-white shadow-2xl rounded-lg w-full max-w-[794px]"
        style={{ border: "1px solid #d1d5db", boxShadow: "0 25px 50px rgba(0,0,0,0.1)" }}
      >
        {/* Header */}
       
        <div className="text-white p-4 flex justify-between items-center rounded-t-lg" style={{ backgroundColor: "#2563eb" }}>
          <div>
            
            <h1 className="text-2xl font-bold">{formData.hospitalName}</h1>
            <p className="text-sm">{formData.hospitalAddress}</p>
            <p className="text-sm">📞 {formData.hospitalContact} | ✉️ {formData.hospitalEmail}</p>
            <p className="text-sm">🌐 {formData.hospitalWebsite}</p>
          </div>
          <div className="flex flex-col items-center">
            <QRCodeCanvas value={`Prescription for ${formData.patientName}`} size={80} />
            <p className="text-xs mt-1">Prescription ID: {formData.patientID || "N/A"}</p>
          </div>
        </div>

        {/* Doctor Details */}
         
        <div className="p-4" style={{ borderBottom: "1px solid #d1d5db" }}>
          <h1>💙 MedX - Your Health, Our Priority</h1>
          <br></br>
          <p className="font-semibold">{formData.doctorName}</p>
          <p>{formData.specialization} ({formData.qualification})</p>
          <p>Reg No: {formData.regNo}</p>
          <p>Date: {new Date().toLocaleDateString()} | Time: {new Date().toLocaleTimeString()}</p>
        </div>

        {/* Patient Info */}
        <div className="p-4" style={{ backgroundColor: "#f9fafb", borderBottom: "1px solid #d1d5db" }}>
          <h3 className="font-bold mb-2" style={{ color: "#2563eb" }}>Patient Information</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p><b>Name:</b> {formData.patientName}</p>
            <p><b>Age/Gender:</b> {formData.age} / {formData.gender}</p>
            <p><b>Blood Group:</b> {formData.bloodGroup}</p>
            <p><b>Patient ID:</b> {formData.patientID}</p>
            <p><b>Contact:</b> {formData.contact}</p>
            <p className="col-span-2"><b>Address:</b> {formData.address}</p>
          </div>
        </div>

        {/* Diagnosis */}
        <div className="p-4" style={{ borderBottom: "1px solid #d1d5db" }}>
          <h3 className="font-bold mb-2" style={{ color: "#2563eb" }}>Diagnosis</h3>
          <p>{formData.diagnosis}</p>
        </div>

        {/* Medicines */}
        <div className="p-4" style={{ borderBottom: "1px solid #d1d5db" }}>
          <h3 className="font-bold mb-2" style={{ color: "#2563eb" }}>Medicines</h3>
          <table className="w-full border text-sm" style={{ borderCollapse: "collapse" }}>
            <thead style={{ backgroundColor: "#dbeafe" }}>
              <tr>
                <th className="border px-2 py-1">Medicine</th>
                <th className="border px-2 py-1">Dosage</th>
                <th className="border px-2 py-1">Duration</th>
                <th className="border px-2 py-1">Notes</th>
              </tr>
            </thead>
            <tbody>
              {formData.medicines.map((med, idx) => (
                <tr key={idx}>
                  <td className="border px-2 py-1">{med.name}</td>
                  <td className="border px-2 py-1">{med.dosage}</td>
                  <td className="border px-2 py-1">{med.duration}</td>
                  <td className="border px-2 py-1">{med.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Instructions */}
        <div className="p-4" style={{ borderBottom: "1px solid #d1d5db" }}>
          <h3 className="font-bold mb-2" style={{ color: "#2563eb" }}>Instructions</h3>
          <p>{formData.instructions}</p>
        </div>

        {/* Follow-up */}
        <div className="p-4" style={{ borderBottom: "1px solid #d1d5db" }}>
          <h3 className="font-bold mb-2" style={{ color: "#2563eb" }}>Follow-up</h3>
          <p>{formData.followUp}</p>
        </div>

        {/* Signature */}
        <div className="p-4 flex justify-between items-center">
          <div>
            <p className="font-semibold">Doctor's Signature:</p>
            <img id="doctor-signature" alt="signature" style={{ width: "150px", display: "none" }} />
          </div>
          <p className="text-sm" style={{ color: "#6b7280" }}>Emergency: {formData.emergencyContact}</p>
        </div>

        {/* Footer */}
        <div className="text-white text-xs text-center py-2 rounded-b-lg" style={{ backgroundColor: "#2563eb" }}>
          <p>This prescription is computer-generated and valid only with doctor’s signature.</p>
          <p>© {new Date().getFullYear()} {formData.hospitalName}</p>
        </div>
      </div>

      {/* PDF Download Button */}
      <button
        onClick={downloadPDF}
        className="mt-6 text-white px-6 py-2 rounded-lg shadow-md"
        style={{ backgroundColor: "#1d4ed8" }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#1e40af")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#1d4ed8")}
      >
        📥 Download as PDF
      </button>
    </div>
  );
}
