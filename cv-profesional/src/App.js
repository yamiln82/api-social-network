import React, { useState } from 'react';
import CVForm from './components/CVForm';
import CVPreview from './components/CVPreview';
import html2pdf from 'html2pdf.js';

function App() {
  const [cvData, setCvData] = useState({
    personalInfo: {
      fullName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    languages: []
  });

  const handleDataChange = (newData) => {
    setCvData(newData);
  };

  const handleExportPDF = () => {
    const element = document.getElementById('cv-preview');
    const opt = {
      margin: 0,
      filename: `CV_${cvData.personalInfo.fullName || 'Profesional'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Generador de CV Profesional
          </h1>
          <p className="text-gray-600">
            Crea tu currículum ideal para multinacionales
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <CVForm cvData={cvData} onDataChange={handleDataChange} />
          </div>

          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Vista Previa</h2>
                <button
                  onClick={handleExportPDF}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
                >
                  Descargar PDF
                </button>
              </div>
              <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                <CVPreview cvData={cvData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
