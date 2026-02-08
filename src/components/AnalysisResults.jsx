'use client';

import { AlertCircle, Tag, FileText, TrendingUp } from 'lucide-react';

const getPriorityStyles = (priority) => {
  switch (priority) {
    case 'Alto':
      return {
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        badgeColor: 'bg-red-100',
        textColor: 'text-red-700',
        dotColor: 'bg-red-600',
      };
    case 'Medio':
      return {
        bgColor: 'bg-amber-50',
        borderColor: 'border-amber-200',
        badgeColor: 'bg-amber-100',
        textColor: 'text-amber-700',
        dotColor: 'bg-amber-600',
      };
    default:
      return {
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        badgeColor: 'bg-green-100',
        textColor: 'text-green-700',
        dotColor: 'bg-green-600',
      };
  }
};

export default function AnalysisResults({ results }) {
  const priorityStyles = getPriorityStyles(results.priority);

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-500">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              {results.clientName}
            </h3>
            <p className="text-slate-600">
              Análisis completado • Presupuesto: <span className="font-semibold">{results.estimatedBudget}</span>
            </p>
          </div>
          <div className="p-3 bg-blue-100 rounded-lg">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Priority Card */}
        <div className={`${priorityStyles.bgColor} rounded-2xl shadow-lg p-8 border-2 ${priorityStyles.borderColor}`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">Nivel de Prioridad</p>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${priorityStyles.dotColor}`} />
                <h4 className={`text-2xl font-bold ${priorityStyles.textColor}`}>
                  {results.priority}
                </h4>
              </div>
            </div>
            <AlertCircle className={`w-6 h-6 ${priorityStyles.textColor}`} />
          </div>
          <p className={`text-sm ${priorityStyles.textColor} opacity-75`}>
            {results.priority === 'Alta'
              ? 'Requiere atención inmediata'
              : results.priority === 'Medio'
                ? 'Moderadamente importante'
                : 'Baja urgencia'}
          </p>
        </div>

        {/* Category Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-slate-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">Categoría del Proyecto</p>
              <h4 className="text-2xl font-bold text-slate-900">{results.category}</h4>
            </div>
            <Tag className="w-6 h-6 text-slate-400" />
          </div>
          <div className="inline-block px-3 py-1 bg-slate-100 rounded-full">
            <p className="text-xs font-medium text-slate-600">{results.category}</p>
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl shadow-lg p-8 border-2 border-slate-200">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold text-slate-900 mb-3">Resumen Ejecutivo</h4>
            <p className="text-slate-700 leading-relaxed line-clamp-4">
              {results.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => navigator.clipboard.writeText(results.summary)}
          className="flex-1 px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
        >
          Copiar Resumen
        </button>
        <button
          className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg"
        >
          Crear Propuesta
        </button>
      </div>

      {/* Info Alert */}
      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-medium text-blue-900">Análisis Inteligente</p>
          <p className="text-blue-700 text-sm">Este análisis fue generado por IA. Revisa los detalles antes de tomar acciones.</p>
        </div>
      </div>
    </div>
  );
}
