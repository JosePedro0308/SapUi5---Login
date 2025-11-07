sap.ui.define([
   "sap/ui/core/mvc/Controller",
   "sap/ui/model/json/JSONModel",
   "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
   "use strict";

   return Controller.extend("ui5.walkthrough.controller.Main", {
      

      onInit: function () { //Modelo onInit
         this.getView().setModel(new JSONModel({
            user: "",
            password:"",
            buttonVisible: false
         }), "login")
      },

      onInputUserLiveChange: function(oEvent){
         console.log("LIVE CHANGE!!!")
         var sNewValue = oEvent.getParameter("newValue");
         
         var oModel = this.getView().getModel("login");

         oModel.setProperty("/buttonVisible", sNewValue != "" ? true : false); //Maneira mais simples do if

         // if(sNewValue != ""){
         //    oModel.setProperty("/buttonVisible", true);
         // } else {
         //    oModel.setProperty("/buttonVisible", false);
         // }

      },

      onPress: function () {
         var oModel = this.getView().getModel("login");
         var sUser = oModel.getProperty("/user");
         var sPassword = oModel.getProperty("/password");
         var bPasswordCorrect = sUser == "admin" && sPassword == "123";
         oModel = undefined;
         oModel?.getProperty

         MessageToast.show(bPasswordCorrect ? "Entrou" : "Falhou")
         if ( bPasswordCorrect) {
              this.getOwnerComponent().getRouter().navTo("page2");
         }

      },
         //Navegar para a Page2 Button Pagina 2
          Start: function () {
  this.getOwnerComponent().getRouter().navTo("page2");
          

         



         // if (sUser == "admin" && sPassword =="123" ){
         //    this.byId("Page1").to("Page2");
         // } else {
         //    MessageToast.show("Falhou!")
         // }




         // debugger;
         // var sUsername = this.byId("inputUser") ? this.byId("inputUser").getValue(): "";
         // var sPassword = this.byId("inputPassword") ? this.byId("inputPassword").getValue(): "";

         // MessageToast.show(sUsername == "admin" && sPassword == "123" ? "Entrou" : "Falhou") //Estudar esta maneira
      },

      onToPage3: function () {
         this.getOwnerComponent().getRouter().navTo("page3");
      }
      
      



   });
}
);
