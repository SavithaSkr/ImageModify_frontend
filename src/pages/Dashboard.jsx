import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import ApiKeyCard from "../components/ApiKeyCard";
import { getApiKey, regenerateApiKey, getUsage } from "../utils/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [apiKey, setApiKey] = useState("");
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    async function fetchData() {
      try {
        // Load API key
        const key = await getApiKey(token);
        console.log("Loaded API Key:", key);
        setApiKey(key);

        // Load usage stats
        const usageStats = await getUsage(token);
        console.log("Loaded usage:", usageStats);
        setUsage(usageStats);
      } catch (err) {
        console.error("Dashboard Error:", err);
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [navigate]);

  const handleRegenerate = async () => {
    const token = localStorage.getItem("token");
    try {
      const newKey = await regenerateApiKey(token);
      setApiKey(newKey);
    } catch (err) {
      alert(err.message || "Failed to regenerate key");
    }
  };

  if (loading) {
    return <div className="p-8">Loading dashboard…</div>;
  }

  if (error) {
    return <div className="p-8 text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-4xl px-4 py-16 mx-auto">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Manage your API key and view your usage statistics.
      </p>

      {/* API Key Section */}
      <div className="mt-6">
        <ApiKeyCard apiKey={apiKey} onRegenerate={handleRegenerate} />
      </div>

      {/* Usage Stats */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-gray-900">
          Usage Statistics
        </h2>

        {usage ? (
          <div className="grid grid-cols-1 gap-6 mt-4 md:grid-cols-2">
            <div className="p-4 bg-white rounded shadow">
              <h3 className="text-lg font-semibold text-gray-800">
                Monthly Edits
              </h3>
              <p className="mt-2 text-3xl font-bold text-primary-600">
                {usage.monthlyEdits ?? 0}
              </p>
            </div>

            <div className="p-4 bg-white rounded shadow">
              <h3 className="text-lg font-semibold text-gray-800">
                Total Edits
              </h3>
              <p className="mt-2 text-3xl font-bold text-primary-600">
                {usage.totalEdits ?? 0}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-gray-600">No usage data available.</p>
        )}
      </div>

      {/* Plan Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-gray-900">
          Subscription Plan
        </h2>

        {usage && usage.plan ? (
          <div className="p-4 mt-4 bg-white rounded shadow">
            <p className="text-lg font-medium text-gray-700">
              Current Plan: {usage.plan.name}
            </p>
            {usage.plan.renewalDate && (
              <p className="text-gray-600">
                Renews on: {usage.plan.renewalDate}
              </p>
            )}
            <Link
              to="/billing"
              className="inline-block mt-2 text-primary-600 hover:underline"
            >
              Manage Billing
            </Link>
          </div>
        ) : (
          <p className="mt-4 text-gray-600">
            You're on the Free plan.{" "}
            <Link to="/pricing" className="text-primary-600 hover:underline">
              Upgrade here
            </Link>
            .
          </p>
        )}
      </div>

      {/* Make.com Instructions */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-gray-900">
          Integrate with Make.com
        </h2>
        <p className="mt-2 text-gray-600">
          Follow these steps to use your API key in Make.com:
        </p>
        <ol className="mt-4 space-y-2 text-gray-600 list-decimal list-inside">
          <li>Log into your Make.com account.</li>
          <li>Add the ImageModify custom app and create a connection.</li>
          <li>Paste your API key when connecting.</li>
          <li>
            Configure your module with image URL + overlay parameters and run
            the scenario.
          </li>
        </ol>
      </div>
    </div>
  );
};

export default Dashboard;
