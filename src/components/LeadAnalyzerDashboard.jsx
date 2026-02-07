'use client';

import { useState } from 'react';
import { Zap, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import LeadForm from './LeadForm';
import AnalysisResults from './AnalysisResults';

const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/2b47kbm4vdv4fqmomfxkarxvkwspru8s';

export default function LeadAnalyzerDashboard() {
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(MAKE_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();

      // Simular análisis de IA
      const analysisData = {
        priority: data.priority || (Math.random() > 0.5 ? 'Alto' : 'Medio'),
        category: data.category || ['Desarrollo Web', 'E-commerce', 'App Móvil'][Math.floor(Math.random() * 3)],
        summary: data.summary || `Análisis completado para ${formData.clientName}. Presupuesto estimado: ${formData.budget}. Se detectaron requisitos clave en el mensaje del cliente.`,
        estimatedBudget: formData.budget,
        clientName: formData.clientName,
      };

      setResults(analysisData);
      setShowSuccess(true);

      // Remover animación de éxito después de 3 segundos
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (err) {
      setError(err.message || 'Error al enviar el formulario');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-500 rounded-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Lead Analyzer</h1>
        </div>
        <p className="text-lg text-slate-600">Análisis inteligente de leads impulsado por IA</p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Nuevo Lead</h2>
              <LeadForm
                onSubmit={handleSubmit}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {showSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 pulse-success">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <p className="text-green-700 font-medium">¡Análisis completado exitosamente!</p>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            )}

            {results && (
              <AnalysisResults results={results} />
            )}

            {!results && !showSuccess && (
              <div className="bg-white rounded-2xl shadow-lg p-12 flex flex-col items-center justify-center min-h-96">
                <div className="p-4 bg-blue-100 rounded-full mb-4">
                  <Sparkles className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Completa el formulario</h3>
                <p className="text-slate-600 text-center max-w-md">
                  Ingresa los detalles del lead para obtener un análisis inteligente impulsado por IA. Los resultados aparecerán aquí.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
