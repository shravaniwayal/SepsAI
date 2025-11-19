import { useState, useEffect } from 'react';
import { supabase, Prediction } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { History, AlertCircle, CheckCircle } from 'lucide-react';

export default function PredictionHistory() {
  const { user } = useAuth();
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.id) loadPredictions();
  }, [user]);

  const loadPredictions = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('predictions')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // ✅ Fix numeric conversion and handle null values
      const cleaned = (data || []).map((p: any) => ({
        ...p,
        risk_score: p.risk_score ? parseFloat(p.risk_score) : null,
      }));

      setPredictions(cleaned);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load predictions');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="max-w-6xl">
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl">
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="flex items-center space-x-3 mb-6">
          <History className="w-8 h-8 text-blue-600" />
          <h3 className="text-2xl font-bold text-gray-800">Prediction History</h3>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm mb-6">
            {error}
          </div>
        )}

        {predictions.length === 0 ? (
          <div className="text-center py-12">
            <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No predictions yet</p>
            <p className="text-gray-400 text-sm mt-2">
              Your prediction history will appear here after you make your first assessment.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Timestamp</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">HR</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">RR</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Temp</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">MAP</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">SpO₂</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">WBC</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Lactate</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Age</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Sex</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Risk Level</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Risk Score</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((prediction) => (
                  <tr
                    key={prediction.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {formatDate(prediction.created_at)}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.heart_rate}</td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.respiratory_rate}</td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.temperature}°C</td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.mean_arterial_pressure}</td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.oxygen_saturation}%</td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.white_blood_cell_count}</td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.lactate_level}</td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.age}</td>
                    <td className="py-3 px-4 text-sm text-gray-800">{prediction.sex}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold ${
                          prediction.risk_level === 'Low Risk'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {prediction.risk_level === 'Low Risk' ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          <AlertCircle className="w-3 h-3" />
                        )}
                        <span>{prediction.risk_level}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-800">
                      {prediction.risk_score !== null
                        ? `${prediction.risk_score.toFixed(2)}%`
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
