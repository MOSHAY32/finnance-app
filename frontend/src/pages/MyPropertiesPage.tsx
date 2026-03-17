import { useState, useEffect, useMemo } from "react";
import { useAuth } from "@clerk/clerk-react";
import { DonutChart } from "../components/charts/DonutChart";
import { AssetCard } from "../components/AssetCard";
import "./MyPropertiesPage.css";


type Asset = {
  _id: string;
  name: string;
  valueILS: number;
};

function MyPropertiesPage() {
  const { getToken } = useAuth();
  const [assets, setAssets] = useState<Asset[]>([]);
  const [newAssetName, setNewAssetName] = useState("");
  const [newAssetValue, setNewAssetValue] = useState("");

  // סך הנכסים
  const totalAssets = useMemo(() => {
  return assets.reduce(
    (sum, a) => sum + (Number.isFinite(a.valueILS) ? a.valueILS : 0),
    0
  );
}, [assets]);

  // Fetch assets מהשרת
  const fetchAssets = async () => {
    try {
      const token = await getToken();
      const res = await fetch(`http://${import.meta.env.VITE_API_URL}/api/properties`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (Array.isArray(data)) {
        setAssets(
          data.map((a) => ({
            ...a,
            valueILS: Number(a.valueILS ?? a.value ?? 0),          }))
        );
      } else {
        setAssets([]);
      }
    } catch (err) {
      console.error("Error fetching assets:", err);
    }
  };

  // Add asset
  const handleAddAsset = async () => {
  if (!newAssetName) return alert("Please enter a name for the asset")

  try {
    const token = await getToken()
    const res = await fetch(`http://${import.meta.env.VITE_API_URL}/api/properties`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: newAssetName,
        valueILS: Number(newAssetValue) || 0, 
      }),
    })

    const created = await res.json()
    console.log("Created asset:", created)

    if (created._id) {
      setAssets((prev) => [
        ...prev,
        { 
          _id: created._id, 
          name: created.name, 
          valueILS: Number(created.valueILS || created.value) || 0 // קח את הערך מה-backend
        },
      ])
    }

    setNewAssetName("")
    setNewAssetValue("")
  } catch (err) {
    console.error("Error adding asset:", err)
  }
}
  // Update asset
  const handleChangeAsset = async (
    _id: string,
    field: "name" | "valueILS",
    value: string
  ) => {
    setAssets((prev) =>
      prev.map((asset) =>
        asset._id === _id
          ? { ...asset, [field]: field === "valueILS" ? Number(value) || 0 : value }
          : asset
      )
    );

    try {
      const token = await getToken();
      await fetch(`http://${import.meta.env.VITE_API_URL}/api/properties/${_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          [field]: field === "valueILS" ? Number(value) || 0 : value,
        }),
      });
    } catch (err) {
      console.error("Error updating asset:", err);
    }
  };

  // Delete asset
  const handleDeleteAsset = async (_id: string) => {
    try {
      const token = await getToken();
      const res = await fetch(`http://${import.meta.env.VITE_API_URL}/api/properties/${_id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete asset");

      setAssets((prev) => prev.filter((a) => a._id !== _id));
    } catch (err) {
      console.error("Error deleting asset:", err);
    }
  };

  // Prepare data for DonutChart
  const assetSegments = assets.map((a, i) => ({
    label: a.name,
    value: a.valueILS,
    color: `hsl(${(i * 60) % 360}, 70%, 50%)`,
    key: a._id,
  }));

  useEffect(() => {
    fetchAssets();
  }, []);

  return (
    <div className="assets-layout">
      <AssetCard total={totalAssets} />

      <div className="assets-table-wrapper">
        <div className="card">
          <h2>My assets</h2>
          <p className="muted small">Track all your assets freely.</p>

          {assetSegments.length > 0 && (
            <div className="assets-donut">
              <DonutChart segments={assetSegments} />
            </div>
          )}

          <div className="assets-table">
            <div className="assets-header-row">
              <span>Name</span>
              <span>Value (₪)</span>
              <span />
            </div>

            {assets.map((a) => (
              <div key={a._id} className="assets-row">
                <input
                  className="assets-input"
                  value={a.name}
                  placeholder="Asset name"
                  onChange={(e) => handleChangeAsset(a._id, "name", e.target.value)}
                />
                <input
                  className="assets-input assets-input-value"
                  value={a.valueILS}
                  placeholder="0"
                  inputMode="decimal"
                  onChange={(e) => handleChangeAsset(a._id, "valueILS", e.target.value)}
                />
                <button
                  type="button"
                  className="assets-delete-btn"
                  onClick={() => handleDeleteAsset(a._id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* הוספת נכס חדש */}
          <div className="add-asset-row">
            <input
              className="assets-input"
              placeholder="New asset name"
              value={newAssetName}
              onChange={(e) => setNewAssetName(e.target.value)}
            />
            <input
              className="assets-input assets-input-value"
              placeholder="0"
              inputMode="decimal"
              value={newAssetValue}
              onChange={(e) => setNewAssetValue(e.target.value)}
            />
            <button type="button" className="add-row-btn" onClick={handleAddAsset}>
              + Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyPropertiesPage;