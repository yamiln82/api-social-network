import { useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function App() {
  const [cvData, setCvData] = useState({
    personalInfo: {
      name: 'María García Rodríguez',
      title: 'Ingeniera de Software Senior',
      email: 'maria.garcia@email.com',
      phone: '+34 600 123 456',
      location: 'Madrid, España',
      linkedin: 'linkedin.com/in/mariagarcia',
      website: 'mariagarcia.dev'
    },
    summary: 'Ingeniera de Software con más de 8 años de experiencia en desarrollo full-stack y liderazgo de equipos técnicos. Especializada en arquitecturas escalables, microservicios y transformación digital. Experiencia comprobada en la entrega de soluciones innovadoras que impulsan el crecimiento empresarial en entornos multinacionales.',
    experience: [
      {
        position: 'Senior Software Engineer & Tech Lead',
        company: 'Tech Global Solutions',
        location: 'Madrid, España',
        period: 'Enero 2020 - Presente',
        achievements: [
          'Lideré un equipo de 8 desarrolladores en la migración de arquitectura monolítica a microservicios, reduciendo el tiempo de despliegue en un 60%',
          'Diseñé e implementé una plataforma de e-commerce que procesa más de 100,000 transacciones diarias',
          'Implementé prácticas de CI/CD que mejoraron la eficiencia del equipo en un 40%',
          'Mentoricé a 5 desarrolladores junior, promoviendo 3 a posiciones senior'
        ]
      },
      {
        position: 'Full Stack Developer',
        company: 'Innovation Labs',
        location: 'Barcelona, España',
        period: 'Marzo 2018 - Diciembre 2019',
        achievements: [
          'Desarrollé aplicaciones web escalables utilizando React, Node.js y PostgreSQL',
          'Optimicé el rendimiento de la base de datos, reduciendo los tiempos de consulta en un 50%',
          'Colaboré con equipos multifuncionales en proyectos internacionales para clientes Fortune 500',
          'Implementé testing automatizado aumentando la cobertura de código al 85%'
        ]
      },
      {
        position: 'Software Developer',
        company: 'StartUp Digital',
        location: 'Madrid, España',
        period: 'Junio 2016 - Febrero 2018',
        achievements: [
          'Participé en el desarrollo de MVP para 3 productos SaaS exitosos',
          'Implementé integraciones con APIs de terceros (Stripe, SendGrid, AWS)',
          'Contribuí al crecimiento de la base de usuarios de 1,000 a 50,000 en 18 meses'
        ]
      }
    ],
    education: [
      {
        degree: 'Máster en Ingeniería de Software',
        institution: 'Universidad Politécnica de Madrid',
        period: '2014 - 2016',
        details: 'Especialización en Arquitectura de Software y Sistemas Distribuidos'
      },
      {
        degree: 'Grado en Ingeniería Informática',
        institution: 'Universidad Complutense de Madrid',
        period: '2010 - 2014',
        details: 'Graduada con Matrícula de Honor'
      }
    ],
    skills: {
      technical: [
        'JavaScript/TypeScript', 'React', 'Node.js', 'Python', 'Java',
        'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes',
        'AWS', 'Azure', 'CI/CD', 'Microservicios', 'GraphQL', 'REST APIs'
      ],
      soft: [
        'Liderazgo de Equipos', 'Comunicación Efectiva', 'Resolución de Problemas',
        'Pensamiento Estratégico', 'Gestión de Proyectos', 'Mentoría'
      ],
      languages: [
        'Español (Nativo)',
        'Inglés (C2 - Fluido)',
        'Francés (B1 - Intermedio)'
      ]
    },
    certifications: [
      'AWS Certified Solutions Architect - Professional',
      'Certified Kubernetes Administrator (CKA)',
      'Professional Scrum Master (PSM I)',
      'Google Cloud Professional Cloud Architect'
    ]
  });

  const [isEditing, setIsEditing] = useState(false);

  const exportToPDF = async () => {
    const element = document.getElementById('cv-content');
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 0;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    pdf.save('curriculum-profesional.pdf');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header con botones */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-slate-800">Currículum Profesional</h1>
          <div className="flex gap-3">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-6 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
            >
              {isEditing ? 'Ver Currículum' : 'Editar'}
            </button>
            <button
              onClick={exportToPDF}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Descargar PDF
            </button>
          </div>
        </div>

        {/* Contenido del CV */}
        <div id="cv-content" className="bg-white shadow-xl rounded-lg overflow-hidden">
          {/* Header del CV */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white p-8">
            <h1 className="text-4xl font-bold mb-2">{cvData.personalInfo.name}</h1>
            <p className="text-xl text-slate-200 mb-4">{cvData.personalInfo.title}</p>
            <div className="grid grid-cols-2 gap-3 text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <span className="font-semibold">Email:</span>
                <span>{cvData.personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Teléfono:</span>
                <span>{cvData.personalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Ubicación:</span>
                <span>{cvData.personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">LinkedIn:</span>
                <span>{cvData.personalInfo.linkedin}</span>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Resumen Profesional */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-3 pb-2 border-b-2 border-blue-600">
                Resumen Profesional
              </h2>
              <p className="text-slate-700 leading-relaxed">{cvData.summary}</p>
            </section>

            {/* Experiencia Profesional */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-blue-600">
                Experiencia Profesional
              </h2>
              {cvData.experience.map((exp, index) => (
                <div key={index} className="mb-6 last:mb-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-800">{exp.position}</h3>
                      <p className="text-lg text-blue-600 font-medium">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-600 font-medium">{exp.period}</p>
                      <p className="text-slate-500 text-sm">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-700 ml-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="leading-relaxed">{achievement}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Educación */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-blue-600">
                Educación
              </h2>
              {cvData.education.map((edu, index) => (
                <div key={index} className="mb-4 last:mb-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">{edu.degree}</h3>
                      <p className="text-blue-600 font-medium">{edu.institution}</p>
                      <p className="text-slate-600 text-sm">{edu.details}</p>
                    </div>
                    <p className="text-slate-600 font-medium">{edu.period}</p>
                  </div>
                </div>
              ))}
            </section>

            {/* Habilidades */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-blue-600">
                Habilidades
              </h2>
              
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Habilidades Técnicas</h3>
                <div className="flex flex-wrap gap-2">
                  {cvData.skills.technical.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Habilidades Blandas</h3>
                <div className="flex flex-wrap gap-2">
                  {cvData.skills.soft.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Idiomas</h3>
                <div className="flex flex-wrap gap-2">
                  {cvData.skills.languages.map((lang, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Certificaciones */}
            <section>
              <h2 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-blue-600">
                Certificaciones
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {cvData.certifications.map((cert, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-700">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-slate-700">
            <strong>💡 Consejo:</strong> Este es un currículum modelo profesional ideal para multinacionales. 
            Puedes personalizarlo con tus propios datos haciendo clic en el botón "Editar" y luego descargarlo en PDF.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
