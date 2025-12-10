sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "project1/model/formatter"
], (BaseController, formatter) => {
  "use strict";
  return BaseController.extend("project1.controller.Remote", {
    onInit() {
      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute("RemoteView").attachPatternMatched(this._onEmployeeMatched, this);
    },
    async _onEmployeeMatched(oEvent) {
      const empID = oEvent.getParameter("arguments").eID;
      console.log(empID);
      // var oModel = this.getView().getModel();
      var empModel = this.getOwnerComponent().getModel("EmployeeJSON");
      const empPath = `/Employees(${empID})`;
      var oContext = this.getOwnerComponent().getModel().bindContext(empPath, undefined, {
        $expand: {
          "remote": true,
          "allocation": true,
          "role": true
        },
      });
      console.log("oCon=",oContext)
      var oDetail = await oContext.requestObject().then(function (oData) {
        return oData;
      });
      empModel.setData(oDetail);
      console.log(oDetail);

      const oTable = this.getView().byId("Table");
      const aFilters = [
        new sap.ui.model.Filter("employee_ID", sap.ui.model.FilterOperator.EQ, empID)
      ]
      oTable.bindItems({
        path: "/Remote",           // Target the Enrollments collection
        filters: aFilters,              // Filter the collection by student_sID
        parameters: {                   // OData V4 parameters
        },
        template: oTable.getBindingInfo("items").template // Use the existing <items> template in the XML View
      });

    },
    formatter: formatter,

    onItemPress(oEvent) {
      const oTableItem = oEvent.getSource();
      var oContext = oTableItem.getBindingContext();
      var sR = oContext.getObject();
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("RequestView", { ID: sR.ID, employee_ID: sR.employee_ID });
      console.log("Selected Request Code: " + sR.ID + sR.employee_ID);

    },
    phbFunction: async function () {
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("PHView", { _: "all" });
    },
    synchronize(){
            var oModel = this.getView().getModel();
            oModel.refresh();
        }
  });
});