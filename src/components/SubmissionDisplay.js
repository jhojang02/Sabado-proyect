import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Briefcase, FileText, GraduationCap, BriefcaseBusiness, File } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa'; // Importar iconos de React Icons

const SubmissionDisplay = ({ submissions }) => {
  if (submissions.length === 0) {
    return (
      <motion.div
        className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-3xl p-8 text-center shadow-lg mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-xl font-semibold text-gray-700">
          ¡Nadie se ha postulado aún!
        </h3>
        <p className="text-gray-500 mt-2">
          Sé el primero en enviar tu hoja de vida y aparecer aquí.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="bg-gradient-to-br from-blue-100 to-cyan-100 border border-blue-200/50 rounded-3xl p-8 shadow-2xl mt-8"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    >
      <h3 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">
        Postulaciones Recibidas
      </h3>
      <div className="space-y-6">
        <AnimatePresence>
          {submissions.map((submission) => {
            // Generar el resumen del perfil con estilo de IA
            const generateProfileSummary = (sub) => {
              let summary = `Análisis de perfil para ${sub.nombre}: `;
              summary += `El candidato ha manifestado interés en la posición de ${sub.cargo}. `;

              if (sub.experiencia) {
                summary += `Se registra experiencia laboral en el ámbito de: "${sub.experiencia}". `;
              }
              if (sub.educacion) {
                summary += `La formación académica indicada es: "${sub.educacion}". `;
              }
              if (sub.mensaje) {
                summary += `Observaciones adicionales del candidato: "${sub.mensaje}". `;
              }

              let contactInfo = [];
              contactInfo.push(`Contacto principal vía correo electrónico: ${sub.email}`);
              if (sub.telefono) {
                contactInfo.push(`y número telefónico: ${sub.telefono}`);
              }
              summary += contactInfo.join(' ');

              let socialMediaLinks = [];
              if (sub.facebook) socialMediaLinks.push(`Facebook (${sub.facebook})`);
              if (sub.x) socialMediaLinks.push(`X (${sub.x})`);
              if (sub.instagram) socialMediaLinks.push(`Instagram (${sub.instagram})`);

              if (socialMediaLinks.length > 0) {
                summary += `. Presencia en plataformas sociales identificada: ${socialMediaLinks.join(', ')}.`;
              } else {
                summary += `. No se han proporcionado enlaces a plataformas sociales.`;
              }
              
              return summary.trim();
            };

            return (
              <motion.div
                key={submission.id}
                className="bg-white/80 backdrop-blur-sm border border-blue-100 rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-start gap-4"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, transition: { duration: 0.3 } }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold">
                  {submission.nombre.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-1">
                    <User size={20} className="text-blue-500" /> {submission.nombre}
                  </p>
                  <p className="text-gray-600 flex items-center gap-2 mb-1">
                    <Mail size={18} className="text-cyan-500" /> {submission.email}
                  </p>
                  {submission.telefono && (
                    <p className="text-gray-600 flex items-center gap-2 mb-1">
                      <Phone size={18} className="text-teal-500" /> {submission.telefono}
                    </p>
                  )}
                  <p className="text-lg font-medium text-gray-700 flex items-center gap-2 mt-2">
                    <Briefcase size={18} className="text-indigo-500" /> Cargo: <span className="font-bold text-blue-600">{submission.cargo}</span>
                  </p>
                  
                  {submission.experiencia && (
                    <div className="mt-3">
                      <p className="text-gray-700 font-medium flex items-center gap-2 mb-1">
                        <BriefcaseBusiness size={18} className="text-purple-500" /> Experiencia:
                      </p>
                      <p className="text-gray-600 text-sm ml-7 italic">{submission.experiencia}</p>
                    </div>
                  )}

                  {submission.educacion && (
                    <div className="mt-3">
                      <p className="text-gray-700 font-medium flex items-center gap-2 mb-1">
                        <GraduationCap size={18} className="text-emerald-500" /> Educación:
                      </p>
                      <p className="text-gray-600 text-sm ml-7 italic">{submission.educacion}</p>
                    </div>
                  )}

                  {submission.mensaje && (
                    <div className="mt-3">
                      <p className="text-gray-700 font-medium flex items-center gap-2 mb-1">
                        <FileText size={18} className="text-red-500" /> Mensaje Adicional:
                      </p>
                      <p className="text-gray-600 text-sm ml-7 italic">"{submission.mensaje}"</p>
                    </div>
                  )}

                  {/* Display de Redes Sociales */}
                  {(submission.facebook || submission.x || submission.instagram) && (
                    <div className="mt-3 pt-3 border-t border-blue-100">
                      <p className="text-gray-700 font-medium mb-2">Redes Sociales:</p>
                      <div className="flex flex-wrap gap-3">
                        {submission.facebook && (
                          <a href={submission.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors duration-200">
                            <FaFacebook size={18} /> Facebook
                          </a>
                        )}
                        {submission.x && (
                          <a href={submission.x} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-gray-700 hover:text-black transition-colors duration-200">
                            <FaTwitter size={18} /> X
                          </a>
                        )}
                        {submission.instagram && (
                          <a href={submission.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-pink-500 hover:text-pink-700 transition-colors duration-200">
                            <FaInstagram size={18} /> Instagram
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {submission.cvFile && (
                    <div className="mt-3">
                      <p className="text-gray-700 font-medium flex items-center gap-2 mb-1">
                        <File size={18} className="text-green-500" /> CV Adjunto:
                      </p>
                      <p className="text-gray-600 text-sm ml-7 italic">{submission.cvFile.name}</p>
                    </div>
                  )}

                  {/* Apartado de Resumen del Perfil */}
                  <div className="mt-4 pt-4 border-t border-blue-200">
                    <h4 className="text-lg font-bold text-blue-700 mb-2">Análisis de Perfil (Generado por IA):</h4>
                    <p className="text-gray-800 leading-relaxed bg-blue-50 p-4 rounded-lg border border-blue-200">
                      {generateProfileSummary(submission)}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default SubmissionDisplay;
