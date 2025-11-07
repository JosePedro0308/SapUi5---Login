sap.ui.define([
   "sap/ui/core/mvc/Controller",
   "sap/m/MessageToast",
   "sap/m/MessageBox",
   "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, MessageBox) {
   "use strict";
   //PORQUE COLOCAR FUNCTION(CONTROLLER,MESSAGETOAST)

   return Controller.extend("ui5.walkthrough.controller.Page3", {



         onClearForm: function () {
            var oModel = this.getView().getModel("formModel");
            oModel.setProperty("/Form/Name", "");
            oModel.setProperty("/Form/Email", "");
            oModel.setProperty("/Form/Age", "");
            oModel.setProperty("/Form/Comment", "");
            MessageBox.success("Formulário Submetido com Sucesso!");
         },

        onInit: function () {
        var oData = {
            Form: {
            Name: "",
            Email: "",
            Age: "",
            Coment: ""
    }
  };
  var oModel = new sap.ui.model.json.JSONModel(oData);
  this.getView().setModel(oModel, "formModel");
},
onNameChange: function (oEvent) {
  var input = oEvent.getSource();
  var value = input.getValue();

  if (!value || value.length < 3) {
    input.setValueState(sap.ui.core.ValueState.Error);
    input.setValueStateText("O nome deve ter pelo menos 3 caracteres");
  } else {
    input.setValueState(sap.ui.core.ValueState.None);
  }
},
onEmailChange: function (oEvent) {
  var input = oEvent.getSource();
  var value = input.getValue();

  if (!value || !value.endsWith("@c2b.pt")) {
    input.setValueState(sap.ui.core.ValueState.Error);
    input.setValueStateText("O email tem de pertencer à empresa (@c2b.pt)");
  } else {
    input.setValueState(sap.ui.core.ValueState.None);
  }
},
onAgeChange: function (oEvent) {
    var input = oEvent.getSource();
    var value = parseInt(input.getValue(), 10);

    if (isNaN(value) || value < 1 || value > 120) {
        input.setValueState(sap.ui.core.ValueState.Error);
        input.setValueStateText("A idade deve ser um número entre 1 e 120.");
    } else {
        input.setValueState(sap.ui.core.ValueState.None);
    }
},
onSubmit: function () {
  var oView = this.getView();
  var bValid = true;

  var aInputIds = ["nameInput", "emailInput", "ageInput"];

  aInputIds.forEach(function (sId) {
    var oInput = oView.byId(sId);
    var sValue = oInput.getValue();

    if (!sValue || oInput.getValueState() === sap.ui.core.ValueState.Error) {
      oInput.setValueState(sap.ui.core.ValueState.Error);
      if (!sValue) {
        oInput.setValueStateText("Campo obrigatório");
      }
      bValid = false;
    }
  });

  if (bValid) {
    this.onClearForm();
  } else {
    sap.m.MessageBox.error("Preenche todos os campos corretamente antes de submeter.");
  }
},

 onPress: function () {
  this.getOwnerComponent().getRouter().navTo("main"); //Ao clicar no botao navega para a view Main
          },

          //Enviar email ao clicar no botao
          onOpenPopoverDialog: function () {
            var oModel = this.getView().getModel("formModel");
  fetch("http://localhost:3000/send-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      to: "teste@exemplo.com", 
      subject: "Teste SAPUI5",
      body: `Nome: ${oModel.getProperty("/Form/Name")}
Email: ${oModel.getProperty("/Form/Email")}
Idade: ${oModel.getProperty("/Form/Age")}
Comentário: ${oModel.getProperty("/Form/Comment")}`
    })
  })
    .then(response => {
      if (!response.ok) {
        throw new Error("Erro ao enviar email");
      }
      return response.json();
    })
    .then(() => {
      sap.m.MessageToast.show("Email enviado com sucesso!");
    })
    .catch(() => {
      sap.m.MessageBox.error("Erro ao enviar email.");
    });
},
    
          //Dialog TESTE:
          

       });

}
);