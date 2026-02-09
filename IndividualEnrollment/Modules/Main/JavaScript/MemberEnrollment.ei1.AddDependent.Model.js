define('MemberEnrollment.ei1.AddDependent.Model',
    [
        'SCModel',
        'Utils'
    ],
    function
    (
        SCModelModule,
        Utils
    ) {
        'use strict';
     
        var SCModel = SCModelModule.SCModel;
     
        function AddDependentModel() {
            SCModel.call(this);
     
            this.urlRoot = function urlRoot () {
                return Utils.getAbsoluteUrl(
                    getExtensionAssetsPath(
                        "Modules/Main/SuiteScript2/MemberEnrollment.ei1.AddDependent.Service.ss"
                    ), true
                )
            }
        }
     
        AddDependentModel.prototype = Object.create(SCModel.prototype);
        AddDependentModel.prototype.constructor = AddDependentModel;

        AddDependentModel.prototype.getValidationRules = function () {
            return {
            spouseFirstName: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    if (!value.length) {
                        return 'First name is required.';
                    }
                    if (/\d/.test(value)) { // Check for numbers in the value
                        return 'First name must not contain numbers.';
                    }
                }
            ],

            depFirstName:[
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    if (!value.length) {
                        return 'First name is required.';
                    }
                    if (/\d/.test(value)) { // Check for numbers in the value
                        return 'First name must not contain numbers.';
                    }
                }
            ],
            depLastName: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    if (!value.length) {
                        return 'Last name is required.';
                    }
                    if (/\d/.test(value)) { // Check for numbers in the value
                        return 'Last name must not contain numbers.';
                    }
                }
            ],

            spouseLastName :[
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    if (!value.length) {
                        return 'Last name is required.';
                    }
                    if (/\d/.test(value)) { // Check for numbers in the value
                        return 'Last name must not contain numbers.';
                    }
                }
            ],
            depDOB: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    if (!value.length) {
                        return 'Date of birth is required.';
                    }
                }
            ],
            spouseDOB:[
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    if (!value.length) {
                        return 'Date of birth is required.';
                    }
                }
            ],
            depEmail: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        return 'Please enter a valid email address.';
                    }
                }
            ],
            spouseEmail: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        return 'Please enter a valid email address.';
                    }
                }
            ],
            depSSN: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    var ssnRegex = /^\d{3}-\d{2}-\d{4}$/; // SSN format XXX-XX-XXXX
                    if (!ssnRegex.test(value)) {
                        return 'Social Security Number must be in the format XXX-XX-XXXX.';
                    }
                }
            ],
            spouseSSN: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    var ssnRegex = /^\d{3}-\d{2}-\d{4}$/; // SSN format XXX-XX-XXXX
                    if (!ssnRegex.test(value)) {
                        return 'Social Security Number must be in the format XXX-XX-XXXX.';
                    }
                }
            ],
            depPhone: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    var phoneRegex = /^\d{10}$/; // 10-digit phone number
                    if (!phoneRegex.test(value)) {
                        return 'Phone number must be a 10-digit number.';
                    }
                }
            ],
            spousePhone: [
                function (value, name) {
                    value = String(value || '').trim(); // Ensure value is a string and trim spaces
                    var phoneRegex = /^\d{10}$/; // 10-digit phone number
                    if (!phoneRegex.test(value)) {
                        return 'Phone number must be a 10-digit number.';
                    }
                }
            ]
                    
            }
        
        }
     
        return AddDependentModel
    })
