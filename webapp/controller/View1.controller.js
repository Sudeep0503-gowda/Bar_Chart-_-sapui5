sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("mini2.controller.View1", {
        onInit: function () {

            // Candidate Data Model
            var oData = {
                Name: "",
                PrimarySkill: "",
                YearsOfExperience: 0,
                TermsAccepted: false
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "candidate");

            // View State Model
            var oViewState = {
                formSubmitted: false
            };

            var oViewModel = new JSONModel(oViewState);
            this.getView().setModel(oViewModel, "viewState");
        },

        onSubmit: function () {
            // Update UI Model
            this.getView().getModel("viewState").setProperty("/formSubmitted", true);
        }
    });
});