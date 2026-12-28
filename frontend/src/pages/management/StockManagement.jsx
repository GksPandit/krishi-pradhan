import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import StockPageHeader from "../../components/management/stock/StockPageHeader";
import StockFilters from "../../components/management/stock/StockFilters";
import StockTable from "../../components/management/stock/StockTable";
import StockGrid from "../../components/management/stock/StockGrid";
import StockPagination from "../../components/management/stock/StockPagination";
import InventoryFormDialog from "../../components/management/stock/InventoryFormDialog";
import ProductDetailsDialog from "../../components/management/stock/ProductDetailsDialog";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { inventory as initialInventory } from "../../data/inventory";
import { exportToCSV } from "../../utils/exportToCSV";
import useLocalStorage from "../../hooks/useLocalStorage";

const ITEMS_PER_PAGE = 5;

const StockManagement = () => {
  const [inventory, setInventory] = useLocalStorage(
    "krishi-pradhan-inventory",
    initialInventory
  );
  const [category, setCategory] = useState("all");
  const [licenseStatus, setLicenseStatus] = useState("all");
  const [view, setView] = useState("table");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeDialog, setActiveDialog] = useState(null);

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setActiveDialog("view");
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setActiveDialog("edit");
  };

  const handleDeleteProduct = (product) => {
    setSelectedProduct(product);
    setActiveDialog("delete");
  };

  const closeProductDialog = () => {
    setActiveDialog(null);
    setSelectedProduct(null);
  };

  const {
    isAddInventoryOpen,
    setIsAddInventoryOpen,
    searchQuery,
    setSearchQuery,
  } = useOutletContext();

  // Filtering
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = inventory.filter((product) => {
    const matchesCategory =
      category === "all" || product.category === category;

    const matchesLicense =
      licenseStatus === "all" ||
      product.licenseStatus === licenseStatus;

    const matchesSearch = [
      product.name,
      product.description,
      product.category,
      product.origin,
    ].some((value) =>
      value.toLowerCase().includes(normalizedQuery)
    );

    return matchesCategory && matchesLicense && matchesSearch;
  });

  // Pagination
  const totalItems = filteredProducts.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / ITEMS_PER_PAGE)
  );

  const activePage = Math.min(currentPage, totalPages);

  const startIndex = (activePage - 1) * ITEMS_PER_PAGE;

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Filter handlers
  const handleCategoryChange = (value) => {
    setCategory(value);
    setCurrentPage(1);
  };

  const handleLicenseChange = (value) => {
    setLicenseStatus(value);
    setCurrentPage(1);
  };

  // Add Inventory
  const handleAddInventory = (product) => {
    setInventory((prev) => [product, ...prev]);

    setCategory("all");
    setLicenseStatus("all");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handleUpdateInventory = (updatedProduct) => {
    setInventory((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );

    setCurrentPage(1);
  };

  const handleConfirmDelete = () => {
    if (!selectedProduct) return;

    setInventory((prev) =>
      prev.filter(
        (product) => product.id !== selectedProduct.id
      )
    );

    setCurrentPage(1);
    closeProductDialog();
  };

  // Export Report
  const handleExport = () => {
    const columns = [
      { label: "Product Name", key: "name" },
      { label: "Description", key: "description" },
      { label: "Category", key: "category" },
      { label: "Origin", key: "origin" },
      { label: "Quantity", key: "quantity" },
      { label: "Unit", key: "unit" },
      { label: "Quality Grade", key: "quality" },
      { label: "License Status", key: "licenseStatus" },
    ];

    exportToCSV(
      filteredProducts,
      columns,
      "inventory-report.csv"
    );
  };

  const pagination = (
    <StockPagination
      currentPage={activePage}
      totalPages={totalPages}
      totalItems={totalItems}
      itemsPerPage={ITEMS_PER_PAGE}
      onPageChange={setCurrentPage}
    />
  );

  return (
    <section className="flex flex-col gap-6">
      <StockPageHeader onExport={handleExport} />

      <StockFilters
        category={category}
        setCategory={handleCategoryChange}
        licenseStatus={licenseStatus}
        setLicenseStatus={handleLicenseChange}
        view={view}
        setView={setView}
      />

      {view === "table" ? (
        <StockTable
          products={paginatedProducts}
          onView={handleViewProduct}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
        >
          {pagination}
        </StockTable>
      ) : (
        <div className="space-y-4">
          <StockGrid
            products={paginatedProducts}
            onView={handleViewProduct}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
          />

          <div className="overflow-hidden rounded-lg border border-line">
            {pagination}
          </div>
        </div>
      )}

      {/* Add Inventory */}
      {isAddInventoryOpen && (
        <InventoryFormDialog
          isOpen={true}
          onClose={() => setIsAddInventoryOpen(false)}
          onSave={handleAddInventory}
        />
      )}

      {/* Edit Inventory */}
      {activeDialog === "edit" && (
        <InventoryFormDialog
          isOpen={true}
          product={selectedProduct}
          onClose={closeProductDialog}
          onSave={handleUpdateInventory}
        />
      )}

      {/* View Product */}
      {activeDialog === "view" && (
        <ProductDetailsDialog
          isOpen={true}
          product={selectedProduct}
          onClose={closeProductDialog}
        />
      )}

      {/* Delete Product */}
      {activeDialog === "delete" && (
        <ConfirmDialog
          isOpen={true}
          onClose={closeProductDialog}
          onConfirm={handleConfirmDelete}
          title="Delete Product?"
          description={`Are you sure you want to delete ${selectedProduct?.name} from the inventory? This action cannot be undone.`}
          confirmText="Delete Product"
        />
      )}
    </section>
  );
};

export default StockManagement;