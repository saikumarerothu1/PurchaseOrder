sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter",
    "sap/ui/model/json/JSONModel",
    "sap/m/ViewSettingsDialog",
    "sap/m/ViewSettingsItem"
], (Controller, Filter, FilterOperator, Sorter, JSONModel, ViewSettingsDialog, ViewSettingsItem) => {
    "use strict";

    return Controller.extend("com.ust.purchaseorder.controller.View1", {

        onInit() {
            const oFilterModel = new JSONModel({
                plantFrom       : "",
                plantTo         : "",
                porgFrom        : "",
                porgTo          : "",
                pgrpFrom        : "",
                pgrpTo          : "",
                materialFrom    : "",
                materialTo      : "",
                vendorFrom      : "",
                vendorTo        : "",
                poDateFrom      : "",
                poDateTo        : "",
                hasActiveFilters: false
            });
            this.getView().setModel(oFilterModel, "filterModel");
        },

        // NAVIGATION
        onRowPress(oEvent) {
            const oItem    = oEvent.getSource();
            const oContext = oItem.getBindingContext();

            if (!oContext) return;

            const sPONumber = oContext.getProperty("PONumber");
            const sPOItem   = oContext.getProperty("POItem");

            if (!sPONumber) {
                sap.m.MessageToast.show("Unable to navigate - missing key fields");
                return;
            }

            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView2", {
                poNumber : encodeURIComponent(sPONumber),
                poItem   : encodeURIComponent(sPOItem)
            });
        },

        // FILTER PANEL TOGGLE
        onFilterPress() {
            const oPanel   = this.byId("panelFilters");
            const bVisible = oPanel.getVisible();
            oPanel.setVisible(!bVisible);
            if (!bVisible) {
                oPanel.setExpanded(true);
            }
        },

        // LIVE SEARCH
        onSearch(oEvent) {
            const sQuery = oEvent.getParameter("query") ||
                           oEvent.getParameter("newValue") || "";
            this._sSearchQuery = sQuery;
            this._applyAllFilters();
        },

        // FILTER FIELD CHANGE
        onFilterChange() {
            this._applyAllFilters();
        },

        // APPLY FILTERS BUTTON
        onApplyFilters() {
            this._applyAllFilters();
        },

        // CLEAR ALL FILTERS
        onClearFilters() {
            const oFilterModel = this.getView().getModel("filterModel");
            oFilterModel.setData({
                plantFrom       : "",
                plantTo         : "",
                porgFrom        : "",
                porgTo          : "",
                pgrpFrom        : "",
                pgrpTo          : "",
                materialFrom    : "",
                materialTo      : "",
                vendorFrom      : "",
                vendorTo        : "",
                poDateFrom      : "",
                poDateTo        : "",
                hasActiveFilters: false
            });
            this._sSearchQuery = "";
            this.byId("searchFieldPO").setValue("");
            this._applyAllFilters();
        },

        // CORE FILTER LOGIC
        _applyAllFilters() {
            const oTable   = this.byId("purchaseOrderTable");
            const oBinding = oTable.getBinding("items");
            if (!oBinding) return;

            const oFM         = this.getView().getModel("filterModel");
            const sPlantFrom  = oFM.getProperty("/plantFrom");
            const sPlantTo    = oFM.getProperty("/plantTo");
            const sPOrgFrom   = oFM.getProperty("/porgFrom");
            const sPOrgTo     = oFM.getProperty("/porgTo");
            const sPGrpFrom   = oFM.getProperty("/pgrpFrom");
            const sPGrpTo     = oFM.getProperty("/pgrpTo");
            const sMtlFrom    = oFM.getProperty("/materialFrom");
            const sMtlTo      = oFM.getProperty("/materialTo");
            const sVendorFrom = oFM.getProperty("/vendorFrom");
            const sVendorTo   = oFM.getProperty("/vendorTo");
            const sPODateFrom = oFM.getProperty("/poDateFrom");
            const sPODateTo   = oFM.getProperty("/poDateTo");
            const sSearch     = this._sSearchQuery || "";

            const aFilters = [];

            // Global search
            if (sSearch) {
                aFilters.push(new Filter({
                    filters: [
                        new Filter("PONumber",  FilterOperator.Contains, sSearch),
                        new Filter("PRNumber",  FilterOperator.Contains, sSearch),
                        new Filter("Material",  FilterOperator.Contains, sSearch),
                        new Filter("Vendor",    FilterOperator.Contains, sSearch),
                        new Filter("GRNo",      FilterOperator.Contains, sSearch),
                        new Filter("InvoiceNo", FilterOperator.Contains, sSearch)
                    ],
                    and: false
                }));
            }

            // Plant range
            if (sPlantFrom && sPlantTo) {
                aFilters.push(new Filter("DeliveryPlant", FilterOperator.BT, sPlantFrom, sPlantTo));
            } else if (sPlantFrom) {
                aFilters.push(new Filter("DeliveryPlant", FilterOperator.GE, sPlantFrom));
            } else if (sPlantTo) {
                aFilters.push(new Filter("DeliveryPlant", FilterOperator.LE, sPlantTo));
            }

            // Purchase Org range
            if (sPOrgFrom && sPOrgTo) {
                aFilters.push(new Filter("PurchaseOrg", FilterOperator.BT, sPOrgFrom, sPOrgTo));
            } else if (sPOrgFrom) {
                aFilters.push(new Filter("PurchaseOrg", FilterOperator.GE, sPOrgFrom));
            } else if (sPOrgTo) {
                aFilters.push(new Filter("PurchaseOrg", FilterOperator.LE, sPOrgTo));
            }

            // Purchase Group range
            if (sPGrpFrom && sPGrpTo) {
                aFilters.push(new Filter("PurchaseGrp", FilterOperator.BT, sPGrpFrom, sPGrpTo));
            } else if (sPGrpFrom) {
                aFilters.push(new Filter("PurchaseGrp", FilterOperator.GE, sPGrpFrom));
            } else if (sPGrpTo) {
                aFilters.push(new Filter("PurchaseGrp", FilterOperator.LE, sPGrpTo));
            }

            // Material range
            if (sMtlFrom && sMtlTo) {
                aFilters.push(new Filter("Material", FilterOperator.BT, sMtlFrom, sMtlTo));
            } else if (sMtlFrom) {
                aFilters.push(new Filter("Material", FilterOperator.GE, sMtlFrom));
            } else if (sMtlTo) {
                aFilters.push(new Filter("Material", FilterOperator.LE, sMtlTo));
            }

            // Vendor range
            if (sVendorFrom && sVendorTo) {
                aFilters.push(new Filter("Vendor", FilterOperator.BT, sVendorFrom, sVendorTo));
            } else if (sVendorFrom) {
                aFilters.push(new Filter("Vendor", FilterOperator.GE, sVendorFrom));
            } else if (sVendorTo) {
                aFilters.push(new Filter("Vendor", FilterOperator.LE, sVendorTo));
            }

            // PO Creation Date range
            if (sPODateFrom && sPODateTo) {
                aFilters.push(new Filter("PODate", FilterOperator.BT, sPODateFrom, sPODateTo));
            } else if (sPODateFrom) {
                aFilters.push(new Filter("PODate", FilterOperator.GE, sPODateFrom));
            } else if (sPODateTo) {
                aFilters.push(new Filter("PODate", FilterOperator.LE, sPODateTo));
            }

            // Mark active filters
            const bHasActive = !!(
                sPlantFrom  || sPlantTo  ||
                sPOrgFrom   || sPOrgTo   ||
                sPGrpFrom   || sPGrpTo   ||
                sMtlFrom    || sMtlTo    ||
                sVendorFrom || sVendorTo ||
                sPODateFrom || sPODateTo ||
                sSearch
            );
            oFM.setProperty("/hasActiveFilters", bHasActive);

            oBinding.filter(aFilters);
        },

        // SORT
        onSortPress() {
            if (!this._oSortDialog) {
                this._oSortDialog = new ViewSettingsDialog({
                    title: "Sort",
                    sortItems: [
                        new ViewSettingsItem({ key: "PONumber",      text: "PO Number" }),
                        new ViewSettingsItem({ key: "PRNumber",      text: "PR Number" }),
                        new ViewSettingsItem({ key: "Material",      text: "Material" }),
                        new ViewSettingsItem({ key: "Vendor",        text: "Vendor" }),
                        new ViewSettingsItem({ key: "GRDate",        text: "GR Date" }),
                        new ViewSettingsItem({ key: "InvoiceAmt",    text: "Invoice Amt" }),
                        new ViewSettingsItem({ key: "PODate",        text: "PO Creation Date" }),
                        new ViewSettingsItem({ key: "DeliveryPlant", text: "Plant" }),
                        new ViewSettingsItem({ key: "PurchaseOrg",   text: "Purchase Org" }),
                        new ViewSettingsItem({ key: "PurchaseGrp",   text: "Purchase Group" })
                    ],
                    confirm: this.onSortConfirm.bind(this)
                });
            }
            this._oSortDialog.open();
        },

        onSortConfirm(oEvent) {
            const oTable      = this.byId("purchaseOrderTable");
            const oBinding    = oTable.getBinding("items");
            const sSortPath   = oEvent.getParameter("sortItem").getKey();
            const bDescending = oEvent.getParameter("sortDescending");
            oBinding.sort(new Sorter(sSortPath, bDescending));
        }
    });
});