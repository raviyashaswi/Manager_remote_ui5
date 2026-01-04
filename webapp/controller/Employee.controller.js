sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "project1/model/formatter",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/ui/model/Sorter",

], (BaseController, formatter, Filter, FilterOperator, Sorter) => {
  "use strict";

  return BaseController.extend("project1.controller.Employee", {
    async onInit() {

    }, formatter: formatter,

    // getUserInfoService: function () {
    //   return new Promise(resolve => sap.ui.require([
    //     "sap/ushell/library" // In the future, "sap/ushell/Container" might need to be required instead. Refer to API reference.
    //   ], sapUshellLib => {
    //     const Container = sapUshellLib.Container;
    //     const service = Container.getServiceAsync("UserInfo"); // .getService is deprecated!
    //     resolve(service);
    //   }));
    // },


    onEmployeesortPress() {
      this._sort("_IDGenTable", "ID");
    },
    onRolesortPress() {
      this._sort("_IDGenTable1", "rID");
    },
    onRequestsortPress() {
      this._sort("_IDGenTable3", "createdAt");
    },
    _sort(itemID, sID) {
      const oTable = this.byId(itemID);
      const oBinding = oTable.getBinding("items");
      const bDescending = !this._bDescending;
      this._bDescending = bDescending;
      const oSorter = new Sorter(sID, bDescending);
      oBinding.sort(oSorter);
    },
    onEmployeeSearch() {
      this._Search("_IDGenSearchFiel", "_IDGenTable", ["name", "email"], ["ID", "role/rID"]);
    },
    onRoleSearch() {
      this._Search("_IDGenSearchField1", "_IDGenTable1", ["rName"], ["rID", "tHours", "tDays"]);
    },
    _Search(sf, itemID, sArray, idArray) {
      const sQuery = this.byId(sf).getValue();
      const oTable = this.byId(itemID);
      const oBinding = oTable.getBinding("items");
      const aFilters = [];
      if (sQuery && sQuery.length > 0) {
        const IsDecimal = !isNaN(sQuery) && !isNaN(parseFloat(sQuery));
        if (IsDecimal) {
          for (let i = 0; i < idArray.length; i++) {
            console.log(idArray[i])
            aFilters.push(new Filter({
              path: idArray[i],
              operator: FilterOperator.EQ,
              value1: sQuery,
            }));
          }
        }
        else {
          for (let i = 0; i < sArray.length; i++) {
            console.log(sArray[i])
            aFilters.push(new Filter({
              path: sArray[i],
              operator: FilterOperator.Contains,
              value1: sQuery,
              caseSensitive: false
            }));
          }
        }
        var ff = new Filter({ filters: aFilters, and: false });
        oBinding.filter(ff);
      }
      else {
        oBinding.filter([]);
      }
    },
    _editModel(tname) {

      var eModel = this.getOwnerComponent().getModel("EditJSON");
      if (eModel.getProperty("/edit") == tname || eModel.getProperty("/edit") == "None") {
        var t = eModel.getProperty("/" + tname + "editOn");
        if (!t == true) {
          eModel.setProperty("/edit", tname);
        }
        else {
          eModel.setProperty("/edit", "None");
        }
        eModel.setProperty("/" + tname + "editOn", !t);
        eModel.setProperty("/" + tname + "editOff", t);
        console.log(eModel.getProperty("/edit"), t, tname)
      }

      else {
        sap.m.MessageToast.show("Editing " + tname + " still in progress");
      }
    },
    onEmployeeeditPress() {
      this._editModel("employee")

    },
    onRoleeditPress() {
      this._editModel("role")

    },
    onEmployeeCancelPress() {
      this._editModel("employee")
    },
    onRoleCancelPress() {
      this._editModel("role")
    },
    async _save() {

      var oModel = this.getView().getModel();
      
      await oModel.submitBatch("deferredGroup")
      .then((oResponse) => {
        var aMessages = this.getView().getModel();
        console.log(aMessages)
        sap.m.MessageToast.show("Saved Successfully",oResponse);
      });
        // .error((err)=>{
        //   sap.m.MessageToast.show(err);
        // })
    },
    onEmployeesavePress() {
      this._save();
      this._editModel("employee");

    },
    onRolesavePress() {
      this._save();
      this._editModel("role");

    },
    _add(itemID) {
      this.getView().byId(itemID).getBinding("items").create({}, false, false, true);
    },
    onEmployeeaddPress() {
      this._add("_IDGenTable")
    },
    onRoleaddPress() {
      this._add("_IDGenTable1")
    },
    Delete(oEvent) {
      var oItem = oEvent.getParameter("listItem");
      oItem.getBindingContext().delete();
      this._save();
    },
    _itempress() {

    },
    onEmployeeItemPress(oEvent) {
      const oTableItem = oEvent.getSource();
      var oContext = oTableItem.getBindingContext();
      var sE = oContext.getObject();
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("RemoteView", { eID: sE.ID });
      console.log("Selected Request Code: " + sE.ID);
      
    },
    onRequestItemPress(oEvent) {
      const oTableItem = oEvent.getSource();
      var oContext = oTableItem.getBindingContext();
      var sR = oContext.getObject();
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("RequestView", { ID: sR.ID, employee_ID: sR.employee_ID });
      console.log("Selected Request Code: " + sR.ID + sR.employee_ID);

    },
    synchronize(){
            var oModel = this.getView().getModel();
            oModel.refresh();
        }
  });
});