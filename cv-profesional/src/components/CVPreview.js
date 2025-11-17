import React from 'react';

const CVPreview = ({ cvData }) => {
  return (
    <div id="cv-preview" className="bg-white p-8 min-h-[297mm]" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header Section */}
      <div className="border-b-4 border-blue-600 pb-6 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {cvData.personalInfo.fullName || 'Tu Nombre'}
        </h1>
        <h2 className="text-xl text-blue-600 font-semibold mb-4">
          {cvData.personalInfo.title || 'Título Profesional'}
        </h2>
        <div className="flex flex-wrap gap-4 text-sm text-gray-700">
          {cvData.personalInfo.email && (
            <div className="flex items-center">
              <span className="font-semibold mr-1">Email:</span>
              <span>{cvData.personalInfo.email}</span>
            </div>
          )}
          {cvData.personalInfo.phone && (
            <div className="flex items-center">
              <span className="font-semibold mr-1">Tel:</span>
              <span>{cvData.personalInfo.phone}</span>
            </div>
          )}
          {cvData.personalInfo.location && (
            <div className="flex items-center">
              <span className="font-semibold mr-1">Ubicación:</span>
              <span>{cvData.personalInfo.location}</span>
            </div>
          )}
        </div>
        {(cvData.personalInfo.linkedin || cvData.personalInfo.website) && (
          <div className="flex flex-wrap gap-4 text-sm text-gray-700 mt-2">
            {cvData.personalInfo.linkedin && (
              <div className="flex items-center">
                <span className="font-semibold mr-1">LinkedIn:</span>
                <span className="text-blue-600 break-all">{cvData.personalInfo.linkedin}</span>
              </div>
            )}
            {cvData.personalInfo.website && (
              <div className="flex items-center">
                <span className="font-semibold mr-1">Web:</span>
                <span className="text-blue-600 break-all">{cvData.personalInfo.website}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Professional Summary */}
      {cvData.summary && (
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            RESUMEN PROFESIONAL
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
            {cvData.summary}
          </p>
        </div>
      )}

      {/* Experience Section */}
      {cvData.experience.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            EXPERIENCIA PROFESIONAL
          </h3>
          {cvData.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{exp.position}</h4>
                  <p className="text-base font-semibold text-blue-600">{exp.company}</p>
                </div>
                <span className="text-sm text-gray-600 font-semibold whitespace-nowrap ml-4">
                  {exp.period}
                </span>
              </div>
              {exp.description && (
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line mt-2">
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education Section */}
      {cvData.education.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            EDUCACIÓN
          </h3>
          {cvData.education.map((edu, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{edu.degree}</h4>
                  <p className="text-base font-semibold text-blue-600">{edu.institution}</p>
                </div>
                <span className="text-sm text-gray-600 font-semibold whitespace-nowrap ml-4">
                  {edu.period}
                </span>
              </div>
              {edu.description && (
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line mt-2">
                  {edu.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills Section */}
      {cvData.skills.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            HABILIDADES TÉCNICAS
          </h3>
          <div className="flex flex-wrap gap-2">
            {cvData.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Languages Section */}
      {cvData.languages.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            IDIOMAS
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {cvData.languages.map((lang, index) => (
              <div key={index} className="flex items-center">
                <span className="font-semibold text-gray-900 mr-2">{lang.language}:</span>
                <span className="text-gray-700">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Note */}
      {!cvData.personalInfo.fullName && !cvData.summary && cvData.experience.length === 0 && (
        <div className="text-center text-gray-400 mt-12">
          <p className="text-lg">Completa el formulario para ver tu CV aquí</p>
        </div>
      )}
    </div>
  );
};

export default CVPreview;
