import { useEffect, useState } from "react";

import { getInventory } from "../api/inventoryApi";

import InventoryStats from "../components/InventoryStats";
import InventoryTable from "../components/InventoryTable";

const InventoryPage = () => {
  const [inventory, setInventory] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const loadInventory = async () => {
    try {
      setLoading(true);

      const data =
        await getInventory();

      setInventory(data);

      setError("");
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to load inventory"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  return (
    <div className="products-page">
      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card">
          Loading inventory...
        </div>
      ) : (
        <>
          <InventoryStats
            inventory={inventory}
          />

          <InventoryTable
            inventory={inventory}
          />
        </>
      )}
    </div>
  );
};

export default InventoryPage;