import { useState, FormEvent } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import { Activity, AlertCircle, CheckCircle } from "lucide-react";

interface PredictionResult {
  risk_level: string;
  risk_score: number; // probability percentage
}

// ✅ InputField moved outside main component
const InputField = ({
  label,
  name,
  type = "text",
  step = "0.1",
  placeholder,
  unit,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  step?: string;
  placeholder: string;
  unit?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
}) => (
  <div>
    <label
      htmlFor={name}
      className="block text-sm font-medium text-gray-700 mb-2"
    >
      {label} {unit && <span className="text-gray-500">({unit})</span>}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      step={step}
      value={value}
      onChange={onChange}
      required
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
      placeholder={placeholder}
    />
  </div>
);

export default function PredictionForm() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    heart_rate: "",
    respiratory_rate: "",
    temperature: "",
    mean_arterial_pressure: "",
    oxygen_saturation: "",
    white_blood_cell_count: "",
    lactate_level: "",
    age: "",
    sex: "Male",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setResult(null);

    try {
      // Send data to Flask backend
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          heart_rate: parseFloat(formData.heart_rate),
          respiratory_rate: parseFloat(formData.respiratory_rate),
          temperature: parseFloat(formData.temperature),
          mean_arterial_pressure: parseFloat(formData.mean_arterial_pressure),
          oxygen_saturation: parseFloat(formData.oxygen_saturation),
          white_blood_cell_count: parseFloat(formData.white_blood_cell_count),
          lactate_level: parseFloat(formData.lactate_level),
          age: parseInt(formData.age),
          sex: formData.sex,
        }),
      });

      if (!response.ok) throw new Error("Backend prediction failed");

      const data: PredictionResult = await response.json();
      setResult(data);

      // ✅ Store prediction record in Supabase (only if user exists)
      if (user && user.id) {
        const { error: insertError } = await supabase.from("predictions").insert([
          {
            user_id: user.id,
            heart_rate: parseFloat(formData.heart_rate),
            respiratory_rate: parseFloat(formData.respiratory_rate),
            temperature: parseFloat(formData.temperature),
            mean_arterial_pressure: parseFloat(formData.mean_arterial_pressure),
            oxygen_saturation: parseFloat(formData.oxygen_saturation),
            white_blood_cell_count: parseFloat(formData.white_blood_cell_count),
            lactate_level: parseFloat(formData.lactate_level),
            age: parseInt(formData.age),
            sex: formData.sex,
            risk_level: data.risk_level,
            risk_score: data.risk_score,
            created_at: new Date().toISOString(),
          },
        ]);

        if (insertError) {
          console.error("Supabase insert error:", insertError);
        }
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Failed to get prediction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl">
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Activity className="w-8 h-8 text-blue-600" />
          <h3 className="text-2xl font-bold text-gray-800">
            Sepsis Risk Prediction
          </h3>
        </div>

        <p className="text-gray-600 mb-6">
          Enter the patient's vital signs and clinical parameters below to assess sepsis risk.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center space-x-2">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div
              className={`${
                result.risk_level === "Low Risk"
                  ? "bg-green-50 border-green-200 text-green-700"
                  : "bg-red-50 border-red-200 text-red-700"
              } border px-6 py-4 rounded-lg flex flex-col space-y-3`}
            >
              <div className="flex items-center space-x-3">
                {result.risk_level === "Low Risk" ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  <AlertCircle className="w-6 h-6" />
                )}
                <div>
                  <p className="font-semibold text-lg">
                    {result.risk_level} of Sepsis ({result.risk_score}% probability)
                  </p>
                  <p className="text-sm mt-1">
                    {result.risk_level === "Low Risk"
                      ? "The patient shows low risk indicators for sepsis."
                      : "The patient shows high risk indicators for sepsis. Immediate medical attention recommended."}
                  </p>
                </div>
              </div>

              {/* Probability Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${
                    result.risk_level === "High Risk"
                      ? "bg-red-500"
                      : "bg-green-500"
                  }`}
                  style={{ width: `${result.risk_score}%` }}
                />
              </div>
            </div>
          )}

          {/* Input Fields */}
          <div className="grid md:grid-cols-2 gap-6">
            <InputField
              label="Heart Rate"
              name="heart_rate"
              placeholder="e.g., 80"
              unit="bpm"
              value={formData.heart_rate}
              onChange={handleChange}
            />
            <InputField
              label="Respiratory Rate"
              name="respiratory_rate"
              placeholder="e.g., 16"
              unit="breaths/min"
              value={formData.respiratory_rate}
              onChange={handleChange}
            />
            <InputField
              label="Temperature"
              name="temperature"
              placeholder="e.g., 37.0"
              unit="°C"
              value={formData.temperature}
              onChange={handleChange}
            />
            <InputField
              label="Mean Arterial Pressure"
              name="mean_arterial_pressure"
              placeholder="e.g., 90"
              unit="mmHg"
              value={formData.mean_arterial_pressure}
              onChange={handleChange}
            />
            <InputField
              label="Oxygen Saturation"
              name="oxygen_saturation"
              placeholder="e.g., 98"
              unit="SpO₂ %"
              value={formData.oxygen_saturation}
              onChange={handleChange}
            />
            <InputField
              label="White Blood Cell Count"
              name="white_blood_cell_count"
              placeholder="e.g., 7500"
              unit="cells/μL"
              value={formData.white_blood_cell_count}
              onChange={handleChange}
            />
            <InputField
              label="Lactate Level"
              name="lactate_level"
              placeholder="e.g., 1.5"
              unit="mmol/L"
              value={formData.lactate_level}
              onChange={handleChange}
            />
            <InputField
              label="Age"
              name="age"
              step="1"
              placeholder="e.g., 45"
              unit="years"
              value={formData.age}
              onChange={handleChange}
            />

            <div>
              <label
                htmlFor="sex"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Sex
              </label>
              <select
                id="sex"
                name="sex"
                value={formData.sex}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Activity className="w-5 h-5" />
                <span>Predict Risk</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
