import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Print Button */}
        <div className="no-print mb-6 text-center">
          <button 
            onClick={() => window.print()} 
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            Descargar / Imprimir CV
          </button>
        </div>

        {/* CV Container */}
        <div className="bg-white shadow-2xl rounded-lg overflow-hidden print:shadow-none print:rounded-none">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-blue-600 text-5xl font-bold shadow-lg">
                JD
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">Juan Pérez Domínguez</h1>
                <h2 className="text-xl md:text-2xl font-light mb-4 opacity-90">Senior Software Engineer</h2>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                  <span className="flex items-center gap-2">
                    <span className="font-semibold">📧</span> juan.perez@email.com
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-semibold">📱</span> +34 600 123 456
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-semibold">📍</span> Madrid, España
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-semibold">💼</span> linkedin.com/in/juanperez
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8 md:p-12">
            {/* Professional Summary */}
            <section className="mb-10">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                Perfil Profesional
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Ingeniero de Software Senior con más de 8 años de experiencia en el desarrollo de aplicaciones 
                empresariales escalables y soluciones cloud. Especializado en arquitecturas de microservicios, 
                desarrollo full-stack y liderazgo de equipos técnicos. Experiencia comprobada trabajando en 
                entornos multinacionales y metodologías ágiles. Apasionado por la innovación tecnológica y 
                la mejora continua de procesos.
              </p>
            </section>

            {/* Experience */}
            <section className="mb-10">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                Experiencia Profesional
              </h3>
              
              <div className="space-y-6">
                {/* Job 1 */}
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Senior Software Engineer</h4>
                      <p className="text-blue-600 font-semibold">Tech Global Solutions S.A.</p>
                    </div>
                    <span className="text-gray-600 font-medium mt-1 md:mt-0">Ene 2021 - Presente</span>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                    <li>Liderazgo técnico de equipo de 6 desarrolladores en proyectos de transformación digital</li>
                    <li>Diseño e implementación de arquitectura de microservicios con Docker y Kubernetes</li>
                    <li>Reducción del 40% en tiempos de respuesta mediante optimización de bases de datos</li>
                    <li>Implementación de CI/CD con Jenkins y GitLab, mejorando el tiempo de despliegue en 60%</li>
                    <li>Mentoría y formación de desarrolladores junior en mejores prácticas de código</li>
                  </ul>
                </div>

                {/* Job 2 */}
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Full Stack Developer</h4>
                      <p className="text-blue-600 font-semibold">Innovatech International</p>
                    </div>
                    <span className="text-gray-600 font-medium mt-1 md:mt-0">Mar 2018 - Dic 2020</span>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                    <li>Desarrollo de aplicaciones web con React, Node.js y MongoDB</li>
                    <li>Integración de APIs RESTful y servicios de terceros (Stripe, AWS S3, SendGrid)</li>
                    <li>Implementación de pruebas automatizadas con Jest y Cypress (cobertura del 85%)</li>
                    <li>Colaboración con equipos multiculturales en España, UK y Estados Unidos</li>
                    <li>Participación en revisiones de código y mejora de estándares de desarrollo</li>
                  </ul>
                </div>

                {/* Job 3 */}
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Junior Software Developer</h4>
                      <p className="text-blue-600 font-semibold">Digital Solutions España</p>
                    </div>
                    <span className="text-gray-600 font-medium mt-1 md:mt-0">Jun 2016 - Feb 2018</span>
                  </div>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                    <li>Desarrollo de módulos frontend con JavaScript, HTML5 y CSS3</li>
                    <li>Mantenimiento y actualización de aplicaciones legacy en PHP y MySQL</li>
                    <li>Resolución de bugs y optimización de rendimiento de aplicaciones web</li>
                    <li>Documentación técnica y manuales de usuario</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Education */}
            <section className="mb-10">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                Formación Académica
              </h3>
              
              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Ingeniería Informática</h4>
                      <p className="text-blue-600 font-semibold">Universidad Politécnica de Madrid</p>
                      <p className="text-gray-600">Especialización en Ingeniería del Software</p>
                    </div>
                    <span className="text-gray-600 font-medium mt-1 md:mt-0">2012 - 2016</span>
                  </div>
                </div>

                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Master en Cloud Computing y Big Data</h4>
                      <p className="text-blue-600 font-semibold">ESIC Business & Marketing School</p>
                    </div>
                    <span className="text-gray-600 font-medium mt-1 md:mt-0">2017 - 2018</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Skills */}
            <section className="mb-10">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                Habilidades Técnicas
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-800 mb-3">Lenguajes de Programación</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">JavaScript/TypeScript</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Python</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Java</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">SQL</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Go</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-3">Frontend</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">React</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Vue.js</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Next.js</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Tailwind CSS</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Redux</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-3">Backend</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Node.js</span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Express</span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Django</span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Spring Boot</span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">FastAPI</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-3">Bases de Datos</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">PostgreSQL</span>
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">MongoDB</span>
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">MySQL</span>
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Redis</span>
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Elasticsearch</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-3">DevOps & Cloud</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Docker</span>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Kubernetes</span>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">AWS</span>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Azure</span>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Jenkins</span>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">GitLab CI</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-3">Herramientas & Metodologías</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">Git</span>
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">Agile/Scrum</span>
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">JIRA</span>
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">Microservicios</span>
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">REST APIs</span>
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">GraphQL</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Certifications */}
            <section className="mb-10">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                Certificaciones
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800">AWS Certified Solutions Architect</h4>
                  <p className="text-gray-600 text-sm">Amazon Web Services - 2022</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800">Professional Scrum Master (PSM I)</h4>
                  <p className="text-gray-600 text-sm">Scrum.org - 2021</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800">MongoDB Certified Developer</h4>
                  <p className="text-gray-600 text-sm">MongoDB University - 2020</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800">Docker Certified Associate</h4>
                  <p className="text-gray-600 text-sm">Docker Inc. - 2021</p>
                </div>
              </div>
            </section>

            {/* Languages */}
            <section className="mb-10">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                Idiomas
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                  <span className="font-semibold text-gray-800">Español</span>
                  <span className="text-gray-600">Nativo</span>
                </div>
                <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                  <span className="font-semibold text-gray-800">Inglés</span>
                  <span className="text-gray-600">C1 - Avanzado</span>
                </div>
                <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                  <span className="font-semibold text-gray-800">Francés</span>
                  <span className="text-gray-600">B1 - Intermedio</span>
                </div>
              </div>
            </section>

            {/* Projects */}
            <section className="mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                Proyectos Destacados
              </h3>
              
              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h4 className="text-lg font-bold text-gray-800">Plataforma de E-commerce Multiregional</h4>
                  <p className="text-gray-700 mt-2">
                    Desarrollo de plataforma de comercio electrónico escalable para 5 países europeos. 
                    Implementación de arquitectura de microservicios con Node.js, React y PostgreSQL. 
                    Gestión de más de 100,000 transacciones diarias con 99.9% de disponibilidad.
                  </p>
                </div>

                <div className="border-l-4 border-blue-600 pl-4">
                  <h4 className="text-lg font-bold text-gray-800">Sistema de Gestión de Inventario en Tiempo Real</h4>
                  <p className="text-gray-700 mt-2">
                    Creación de sistema de gestión de inventario con sincronización en tiempo real usando 
                    WebSockets y Redis. Reducción del 70% en errores de stock y mejora significativa en 
                    la experiencia del usuario.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="bg-gray-100 p-6 text-center text-gray-600 text-sm">
            <p>Referencias disponibles bajo solicitud</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
