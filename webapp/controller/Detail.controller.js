sap.ui.define([
    "sap/ui/core/mvc/Controller"
  ], function (Controller) {
    "use strict";
  
    return Controller.extend("btp.routingnavigation.controller.Detail", {
      onInit: function () {
        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.getRoute("productDetail").attachPatternMatched(this.onProductMatched, this);
      },
  
      onProductMatched: function (oEvent) {
        const productId = oEvent.getParameter("arguments").productId;
        const sPath = "/" + productId;
  
        this.getView().bindElement({
          path: sPath,
          model: "Products"
        });
      },
  
      onNavBack: function () {
        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.navTo("master");
      }
    });
  });
  