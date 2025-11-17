import React from 'react';

const CVForm = ({ cvData, onDataChange }) => {
  const handlePersonalInfoChange = (field, value) => {
    onDataChange({
      ...cvData,
      personalInfo: {
        ...cvData.personalInfo,
        [field]: value
      }
    });
  };

  const handleSummaryChange = (value) => {
    onDataChange({
      ...cvData,
      summary: value
    });
  };

  const handleExperienceChange = (index, field, value) => {
    const newExperience = [...cvData.experience];
    newExperience[index] = {
      ...newExperience[index],
      [field]: value
    };
    onDataChange({
      ...cvData,
      experience: newExperience
    });
  };

  const addExperience = () => {
    onDataChange({
      ...cvData,
      experience: [
        ...cvData.experience,
        { company: '', position: '', period: '', description: '' }
      ]
    });
  };

  const removeExperience = (index) => {
    const newExperience = cvData.experience.filter((_, i) => i !== index);
    onDataChange({
      ...cvData,
      experience: newExperience
    });
  };

  const handleEducationChange = (index, field, value) => {
    const newEducation = [...cvData.education];
    newEducation[index] = {
      ...newEducation[index],
      [field]: value
    };
    onDataChange({
      ...cvData,
      education: newEducation
    });
  };

  const addEducation = () => {
    onDataChange({
      ...cvData,
      education: [
        ...cvData.education,
        { institution: '', degree: '', period: '', description: '' }
      ]
    });
  };

  const removeEducation = (index) => {
    const newEducation = cvData.education.filter((_, i) => i !== index);
    onDataChange({
      ...cvData,
      education: newEducation
    });
  };

  const handleSkillsChange = (value) => {
    const skillsArray = value.split(',').map(skill => skill.trim()).filter(skill => skill);
    onDataChange({
      ...cvData,
      skills: skillsArray
    });
  };

  const handleLanguagesChange = (index, field, value) => {
    const newLanguages = [...cvData.languages];
    newLanguages[index] = {
      ...newLanguages[index],
      [field]: value
    };
    onDataChange({
      ...cvData,
      languages: newLanguages
    });
  };

  const addLanguage = () => {
    onDataChange({
      ...cvData,
      languages: [
        ...cvData.languages,
        { language: '', level: '' }
      ]
    });
  };

  const removeLanguage = (index) => {
    const newLanguages = cvData.languages.filter((_, i) => i !== index);
    onDataChange({
      ...cvData,
      languages: newLanguages
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
          Información Personal
        </h3>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Nombre Completo"
            value={cvData.personalInfo.fullName}
            onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Título Profesional (ej: Ingeniero de Software Senior)"
            value={cvData.personalInfo.title}
            onChange={(e) => handlePersonalInfoChange('title', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="email"
            placeholder="Email"
            value={cvData.personalInfo.email}
            onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="tel"
            placeholder="Teléfono"
            value={cvData.personalInfo.phone}
            onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Ubicación (ej: Madrid, España)"
            value={cvData.personalInfo.location}
            onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="LinkedIn (URL)"
            value={cvData.personalInfo.linkedin}
            onChange={(e) => handlePersonalInfoChange('linkedin', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Sitio Web / Portfolio (opcional)"
            value={cvData.personalInfo.website}
            onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
          Resumen Profesional
        </h3>
        <textarea
          placeholder="Describe tu perfil profesional, experiencia clave y objetivos (2-3 párrafos)"
          value={cvData.summary}
          onChange={(e) => handleSummaryChange(e.target.value)}
          rows="5"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2">
            Experiencia Laboral
          </h3>
          <button
            onClick={addExperience}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-1 px-4 rounded-lg transition duration-200"
          >
            + Agregar
          </button>
        </div>
        {cvData.experience.map((exp, index) => (
          <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <div className="flex justify-between items-start mb-3">
              <span className="text-sm font-semibold text-gray-600">Experiencia {index + 1}</span>
              <button
                onClick={() => removeExperience(index)}
                className="text-red-500 hover:text-red-700 font-semibold text-sm"
              >
                Eliminar
              </button>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Empresa"
                value={exp.company}
                onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Cargo"
                value={exp.position}
                onChange={(e) => handleExperienceChange(index, 'position', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Período (ej: Enero 2020 - Presente)"
                value={exp.period}
                onChange={(e) => handleExperienceChange(index, 'period', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="Descripción de responsabilidades y logros"
                value={exp.description}
                onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2">
            Educación
          </h3>
          <button
            onClick={addEducation}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-1 px-4 rounded-lg transition duration-200"
          >
            + Agregar
          </button>
        </div>
        {cvData.education.map((edu, index) => (
          <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <div className="flex justify-between items-start mb-3">
              <span className="text-sm font-semibold text-gray-600">Educación {index + 1}</span>
              <button
                onClick={() => removeEducation(index)}
                className="text-red-500 hover:text-red-700 font-semibold text-sm"
              >
                Eliminar
              </button>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Institución"
                value={edu.institution}
                onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Título / Grado"
                value={edu.degree}
                onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Período (ej: 2015 - 2019)"
                value={edu.period}
                onChange={(e) => handleEducationChange(index, 'period', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="Descripción adicional (opcional)"
                value={edu.description}
                onChange={(e) => handleEducationChange(index, 'description', e.target.value)}
                rows="2"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
          Habilidades Técnicas
        </h3>
        <textarea
          placeholder="Ingresa tus habilidades separadas por comas (ej: JavaScript, React, Node.js, Python, SQL)"
          value={cvData.skills.join(', ')}
          onChange={(e) => handleSkillsChange(e.target.value)}
          rows="3"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2">
            Idiomas
          </h3>
          <button
            onClick={addLanguage}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-1 px-4 rounded-lg transition duration-200"
          >
            + Agregar
          </button>
        </div>
        {cvData.languages.map((lang, index) => (
          <div key={index} className="mb-3 p-3 border border-gray-200 rounded-lg bg-gray-50">
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm font-semibold text-gray-600">Idioma {index + 1}</span>
              <button
                onClick={() => removeLanguage(index)}
                className="text-red-500 hover:text-red-700 font-semibold text-sm"
              >
                Eliminar
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Idioma"
                value={lang.language}
                onChange={(e) => handleLanguagesChange(index, 'language', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Nivel (ej: Nativo, Avanzado)"
                value={lang.level}
                onChange={(e) => handleLanguagesChange(index, 'level', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CVForm;
