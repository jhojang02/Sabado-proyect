import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, User, Mail, Phone, FileText, Send, GraduationCap, BriefcaseBusiness, Upload } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa'; // Importar iconos de React Icons

const VacanteForm = ({ onNewSubmission }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    cargo: '',
    experiencia: '',
    educacion: '',
    mensaje: '',
    cvFile: null, // Para el archivo del CV
    facebook: '',
    x: '', // Para Twitter/X
    instagram: ''
  });

  const cargos = [
    { value: '', label: 'Selecciona un cargo' },
    { value: 'Administrativo', label: 'Administrativo' },
    { value: 'Desarrollo', label: 'Desarrollo' },
    { value: 'Operarios', label: 'Operarios' },
    { value: 'Auxiliares', label: 'Auxiliares' },
    { value: 'Analistas', label: 'Analistas' },
    { value: 'Diseñador UX/UI', label: 'Diseñador UX/UI' },
    { value: 'Especialista en Marketing Digital', label: 'Especialista en Marketing Digital' },
    { value: 'Contador', label: 'Contador' },
    { value: 'Gerente de Proyectos', label: 'Gerente de Proyectos' },
    { value: 'Soporte Técnico', label: 'Soporte Técnico' },
    { value: 'Recursos Humanos', label: 'Recursos Humanos' },
    { value: 'Ventas', label: 'Ventas' },
    { value: 'Logística', label: 'Logística' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, cvFile: e.target.files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí es donde normalmente enviarías los datos a un servidor o base de datos.
    // Por ahora, solo los pasaremos a la función onNewSubmission
    onNewSubmission({ ...formData, id: Date.now() }); // Añadimos un ID simple
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      cargo: '',
      experiencia: '',
      educacion: '',
      mensaje: '',
      cvFile: null,
      facebook: '',
      x: '',
      instagram: ''
    });
    // Limpiar el input de archivo manualmente si es necesario
    e.target.reset(); 
  };

  return (
    <motion.div
      className="bg-gradient-to-br from-blue-50 to-cyan-50 backdrop-blur-xl border border-blue-200/50 rounded-3xl p-8 shadow-2xl max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">
        Sube tu Hoja de Vida
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nombre Completo */}
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Tu Nombre Completo"
            className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black placeholder-blue-400/70"
            required
          />
        </div>

        {/* Correo Electrónico */}
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Correo Electrónico"
            className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black placeholder-blue-400/70"
            required
          />
        </div>

        {/* Número de Teléfono */}
        <div className="relative">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
          <input
            type="tel"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            placeholder="Número de Teléfono"
            className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black placeholder-blue-400/70"
          />
        </div>

        {/* Cargo al que aplica */}
        <div className="relative">
          <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
          <select
            name="cargo"
            value={formData.cargo}
            onChange={handleChange}
            className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black"
            required
          >
            {cargos.map(cargo => (
              <option key={cargo.value} value={cargo.value}>
                {cargo.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-blue-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>

        {/* Experiencia Laboral */}
        <div className="relative">
          <BriefcaseBusiness className="absolute left-4 top-4 text-blue-400" size={20} />
          <textarea
            name="experiencia"
            value={formData.experiencia}
            onChange={handleChange}
            placeholder="Describe tu experiencia laboral relevante (empresas, roles, logros...)"
            rows="4"
            className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black resize-y placeholder-blue-400/70"
          ></textarea>
        </div>

        {/* Educación */}
        <div className="relative">
          <GraduationCap className="absolute left-4 top-4 text-blue-400" size={20} />
          <textarea
            name="educacion"
            value={formData.educacion}
            onChange={handleChange}
            placeholder="Tu formación académica (títulos, instituciones, años...)"
            rows="3"
            className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black resize-y placeholder-blue-400/70"
          ></textarea>
        </div>

        {/* Mensaje Adicional */}
        <div className="relative">
          <FileText className="absolute left-4 top-4 text-blue-400" size={20} />
          <textarea
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            placeholder="Cuéntanos algo más sobre ti o por qué eres el candidato ideal..."
            rows="5"
            className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black resize-y placeholder-blue-400/70"
          ></textarea>
        </div>

        {/* Redes Sociales */}
        <div className="space-y-4 pt-4 border-t border-blue-200">
          <h3 className="text-xl font-semibold text-blue-700">Tus Redes Sociales (Opcional)</h3>
          <div className="relative">
            <FaFacebook className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={20} />
            <input
              type="url"
              name="facebook"
              value={formData.facebook}
              onChange={handleChange}
              placeholder="URL de tu perfil de Facebook"
              className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black placeholder-blue-400/70"
            />
          </div>
          <div className="relative">
            <FaTwitter className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
            <input
              type="url"
              name="x"
              value={formData.x}
              onChange={handleChange}
              placeholder="URL de tu perfil de X (Twitter)"
              className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black placeholder-blue-400/70"
            />
          </div>
          <div className="relative">
            <FaInstagram className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-500" size={20} />
            <input
              type="url"
              name="instagram"
              value={formData.instagram}
              onChange={handleChange}
              placeholder="URL de tu perfil de Instagram"
              className="w-full pl-12 pr-4 py-3 bg-blue-50 border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-300 text-black placeholder-blue-400/70"
            />
          </div>
        </div>

        {/* Subir CV */}
        <div className="relative border border-dashed border-blue-400 rounded-xl p-6 text-center bg-blue-50 hover:bg-blue-100 transition-all duration-300">
          <input
            type="file"
            name="cvFile"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".pdf,.doc,.docx"
          />
          <div className="flex flex-col items-center justify-center">
            <Upload className="text-blue-500 mb-2" size={30} />
            <p className="text-gray-700 font-medium">
              {formData.cvFile ? formData.cvFile.name : "Arrastra tu CV aquí o haz clic para subir"}
            </p>
            <p className="text-sm text-gray-500 mt-1">(PDF, DOC, DOCX - Máx. 5MB)</p>
          </div>
        </div>

        {/* Botón de Enviar */}
        <motion.button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Send size={20} />
          Enviar Postulación
        </motion.button>
      </form>
    </motion.div>
  );
};

export default VacanteForm;
