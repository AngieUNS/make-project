// src/components/LeadForm.jsx
'use client';

import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

const BUDGET_OPTIONS = [
  { value: '$0-$5K', label: '$0 - $5,000 USD' },
  { value: '$5K-$20K', label: '$5,000 - $20,000 USD' },
  { value: '$20K-$50K', label: '$20,000 - $50,000 USD' },
  { value: '$50K-$100K', label: '$50,000 - $100,000 USD' },
  { value: '$100K+', label: '$100,000+ USD' },
];

// Componente movido fuera de LeadForm para que no se recree en cada render
const FormField = ({ label, error, children }) => (
    <div className="mb-6">
      <label className="block text-sm font-semibold text-slate-900 mb-2">
        {label}
      </label>
      {children}
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
);

export default function LeadForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    clientName: '',
    email: '',
    budget: '',
    message: '',
  });

  const [validationErrors, setValidationErrors] = useState({});

  const validateForm = () => {
    const errors = {};

    if (!formData.clientName.trim()) {
      errors.clientName = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      errors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Email inválido';
    }

    if (!formData.budget) {
      errors.budget = 'Selecciona un presupuesto';
    }

    if (!formData.message.trim()) {
      errors.message = 'El mensaje es requerido';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'El mensaje debe tener al menos 10 caracteres';
    }

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    onSubmit(formData);

    setFormData({
      clientName: '',
      email: '',
      budget: '',
      message: '',
    });
    setValidationErrors({});
  };

  return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <FormField label="Nombre del Cliente" error={validationErrors.clientName}>
          <input
              type="text"
              name="clientName"
              value={formData.clientName}
              onChange={handleChange}
              placeholder="Ej: Acme Corp"
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  validationErrors.clientName
                      ? 'border-red-300 bg-red-50'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
              }`}
              disabled={isLoading}
          />
        </FormField>

        <FormField label="Email" error={validationErrors.email}>
          <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="contacto@empresa.com"
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  validationErrors.email
                      ? 'border-red-300 bg-red-50'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
              }`}
              disabled={isLoading}
          />
        </FormField>

        <FormField label="Presupuesto Estimado" error={validationErrors.budget}>
          <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  validationErrors.budget
                      ? 'border-red-300 bg-red-50'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
              }`}
              disabled={isLoading}
          >
            <option value="">Selecciona un rango...</option>
            {BUDGET_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
            ))}
          </select>
        </FormField>

        <FormField label="Mensaje o Requerimiento del Proyecto" error={validationErrors.message}>
        <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe en detalle los requisitos del proyecto..."
            rows={6}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                validationErrors.message
                    ? 'border-red-300 bg-red-50'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300'
            }`}
            disabled={isLoading}
        />
        </FormField>

        <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 spinner" />
                <span>Analizando...</span>
              </>
          ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Analizar Lead</span>
              </>
          )}
        </button>
      </form>
  );
}
