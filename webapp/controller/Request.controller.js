sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "project1/model/formatter",
], (Controller, formatter) => {
  "use strict";

  return Controller.extend("project1.controller.Request", {
    onInit() {
      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute("RequestView").attachPatternMatched(this._onRequestMatched, this);
    },
    async _onRequestMatched(oEvent) {
      globalThis.rID = oEvent.getParameter("arguments").ID;
      globalThis.eID = oEvent.getParameter("arguments").employee_ID;

      var sExpandQuery = `remote($filter=ID eq ${rID}),allocation,role`;
      var sPath = `/Employees(${eID})`;
      var oContext = this.getOwnerComponent().getModel().bindContext(sPath, undefined, { $expand: sExpandQuery });
      var oDetail = await oContext.requestObject().then(function (oData) {
        return oData;
      })
      this.getOwnerComponent().getModel("RemoteModel").setData(oDetail);
      // console.log(oDetail)
    },
    formatter: formatter,
    Approve() {
      this._updateStatus(1);

    },
    Reject() {
      this._updateStatus(-1);
    },
    async _updateStatus(iNewStatus) {
      debugger
      var oModel = this.getView().getModel();
      var sPath = "/Remote(" + rID + ")";
      var oContext = oModel.bindContext(sPath).getBoundContext();
      oContext.setProperty("status", iNewStatus);

      var oModel = this.getView().getModel();
      await oModel.submitBatch("deferredGroup")
        .then((oResponse) => {
          sap.m.MessageToast.show("Saved Successfully");
        })
        // .error((oError) => {
        //   sap.m.MessageToast.show("Error Occured ", oError);
        // })
      var sExpandQuery = `remote($filter=ID eq ${rID}),allocation,role`;
      var sPath = `/Employees(${eID})`;
      var oContext = this.getOwnerComponent().getModel().bindContext(sPath, undefined, { $expand: sExpandQuery });
      var oDetail = await oContext.requestObject().then(function (oData) {
        return oData;
      })
      this.getOwnerComponent().getModel("RemoteModel").setData(oDetail);
      console.log(this.getOwnerComponent().getModel("RemoteModel").getData())
      // var sPath = "/Remote";
      // let oBindList = oModel.bindList(sPath);

      // let aFilter = new sap.ui.model.Filter("ID", sap.ui.model.FilterOperator.EQ, rID);
      // oBindList.filter(aFilter).requestContexts().then(function (aContexts) {
      //   console.log(aContexts);
      //   aContexts[0].setProperty("status", iNewStatus);
      // })
      //   ;
    }
  });
});