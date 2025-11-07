sap.ui.define([
   "sap/ui/core/mvc/Controller",
   "sap/m/MessageToast", 
   "sap/ui/model/json/JSONModel",
   "sap/m/Dialog",
   "sap/m/Button",
   "sap/m/library",
   "sap/m/Text"

   
], function (Controller, MessageToast, JSONModel, Dialog, Button, mobileLibrary, Text) {
   "use strict";
   var ButtonType = mobileLibrary.ButtonType;
	var DialogType = mobileLibrary.DialogType;


   return Controller.extend("ui5.walkthrough.controller.Page2", {

     onInit: function () {
   this.getView().setModel(new sap.ui.model.json.JSONModel({
      Users: [
         { Nome: "João Silva", Email: "joao@c2b.pt", Ativo: false, Foto: "img/Foto.jpg"},
         { Nome: "Maria Costa", Email: "Maria@c2b.pt",Ativo: true, Foto: "img/Foto.jpg" },
         { Nome: "Pedro Rocha", Email: "pedro@c2b.pt", Ativo: false, Foto: "img/Foto.jpg"}
      ]
   }), "usersTable");
   
},
          onPress: function () {
  this.getOwnerComponent().getRouter().navTo("main"); //Ao clicar no botao navega para a view Main
          },
          //Ao escrever na search field filtra a tabela
            liveChange: function (oEvent) {
   var sValue = oEvent.getParameter("newValue");
   var oTable = this.byId("usersTable");
   var oBinding = oTable.getBinding("items");
   var oFilter = new sap.ui.model.Filter("Nome", sap.ui.model.FilterOperator.Contains, sValue);
   oBinding.filter([oFilter]);
            },

            BtnTabela: function () {
   MessageToast.show("Botão detalhes clicado!");
            },

            onDefaultMessageDialogPress: function () {
                //var oBotao = new Button
               	if (!this.oDefaultMessageDialog) {
				this.oDefaultMessageDialog = new Dialog({
					type: DialogType.Message,
					title: "Default Message",
					content: new Text({ text: "Sory, details are Not available at the moment." }),
					beginButton: new Button({
						type: ButtonType.Emphasized,
						text: "OK",
						press: function () {
							this.oDefaultMessageDialog.close();
						}.bind(this)
					})
				});
			}
         this.oDefaultMessageDialog.open();


            }

       });
}
);
