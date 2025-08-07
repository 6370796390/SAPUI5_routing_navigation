sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
], (Controller,MessageToast,MessageBox,JSONModel) => {
    "use strict";

    return Controller.extend("btp.routingnavigation.controller.Master", {
        onInit:function() {
            var that = this;
        $.ajax({
            url: "https://services.odata.org/Northwind/Northwind.svc/Products?$format=json",
            method: "GET",
            dataType: "json",
            success: function (data) {
                var oModel = new JSONModel(data.value); 
                that.getView().setModel(oModel, "Products"); 
                MessageToast.show("Data loaded successfully!");
            },
            error: function () {
                MessageToast.show("Failed to load dashboard data.");
            }
        });
        },
        onItemSelected: function (oEvent) {
            const oSelectedItem = oEvent.getParameter("listItem");
            const oBindingContext = oSelectedItem.getBindingContext("Products");
            const sPath = oBindingContext.getPath(); 
            const sProductId = sPath.slice(1);     
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("productDetail", {
                productId: sProductId
              });              
        }
    });
});