sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter",

], (Controller, Filter, FilterOperator, Sorter) => {
    "use strict";
    return Controller.extend("project1.controller.PH", {
        onInit() {
            // const oComponent = this.getView().getViewData()?.component;
            // if (oComponent) {
            //     this._oRouter = oComponent.getRouter();
            // } else {
            //     console.warn("No component context found. Router unavailable.");
            // }
            // const oRouter = this.getOwnerComponent().getRouter();
            // oRouter.getRoute("PHView").attachPatternMatched(this._onRouteMatched, this);
        },
        onHeaderButtonPress() {
            var oFCL = this.oView.getParent().getParent();
            oFCL.setLayout(fioriLibrary.LayoutType.OneColumn);
        },

        onPress: function () {
            const oList = this.byId("_IDGenList1");
            const oBinding = oList.getBinding("items");
            const bDescending = !this._bDescending;
            this._bDescending = bDescending;
            const oSorter = new Sorter("date", bDescending);
            oBinding.sort(oSorter);
        },

        onSearch: function () {
            const sDayQuery = this.byId("_IDGenSearchField").getValue();
            const sDateQuery = this.byId("DP1").getValue();

            const oList = this.byId("_IDGenList1");
            const oBinding = oList.getBinding("items");
            const aFilters = [];

            if (sDayQuery) {
                aFilters.push(new Filter({
                    path: "day",
                    operator: FilterOperator.Contains,
                    value1: sDayQuery,
                    caseSensitive: false
                }));
            }

            if (sDateQuery) {
                aFilters.push(new Filter({
                    path: "date",
                    operator: FilterOperator.Contains,
                    value1: sDateQuery,
                    caseSensitive: false
                }));
            }

            oBinding.filter(aFilters);
        }
    });
});