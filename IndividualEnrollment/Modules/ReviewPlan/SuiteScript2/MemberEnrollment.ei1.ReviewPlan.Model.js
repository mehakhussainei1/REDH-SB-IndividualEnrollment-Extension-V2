/**
* @NApiVersion 2.1
* @NModuleScope TargetAccount
*/
define(['N/search', 'N/runtime'], function (search, runtime) {
    'use strict';

    var ReviewPlanModel = {
        get: function (request) {
            // var primaryMemberId = "62488";
            var primaryMemberId =request.parameters.userInternalId ? request.parameters.userInternalId :  runtime.getCurrentUser().id;

            // Customer Details
            var customerSearchObj = search.create({
                type: search.Type.CUSTOMER,
                filters: [["internalid", "anyof", primaryMemberId]],
                columns: [
                    "firstname", "lastname", "email",
                    "custentity_social_security_num", "custentity_dob",
                    "custentity_gender"
                ]
            });

            var customerSearchResult = customerSearchObj.run().getRange({ start: 0, end: 1 });
            var customerData = {};

            if (customerSearchResult.length > 0) {
                customerData = {
                    firstname: customerSearchResult[0].getValue("firstname"),
                    lastname: customerSearchResult[0].getValue("lastname"),
                    email: customerSearchResult[0].getValue("email"),
                    ssn: customerSearchResult[0].getValue("custentity_social_security_num"),
                    dateofbirth: customerSearchResult[0].getValue("custentity_dob"),
                    gender: customerSearchResult[0].getText("custentity_gender")
                };
            }

            // Search for dependents
            var dependentRecordSearchObj = search.create({
                type: search.Type.CUSTOMER,
                filters: [["parent", "anyof", primaryMemberId],
                'AND',
                ['internalid', 'noneof', primaryMemberId]
            ],
                columns: [
                    "custentity_ei1_dependent_relationship", "firstname",
                    "lastname", "custentity_dob",
                    "email", "custentity_gender",
                    "custentity_social_security_num", "phone"
                ]
            });

            var dependentRecordSearchResult = dependentRecordSearchObj.run();
            var resultRange = dependentRecordSearchResult.getRange({ start: 0, end: 1000 });

            var dependents = [];
            for (var i = 0; i < resultRange.length; i++) {
                dependents.push({
                    name: resultRange[i].getValue('firstname') + " " + resultRange[i].getValue('lastname'),
                    relationship: resultRange[i].getText('custentity_ei1_dependent_relationship'),
                    firstname: resultRange[i].getValue('firstname'),
                    lastname: resultRange[i].getValue('lastname'),
                    dateofbirth: resultRange[i].getValue('custentity_dob'),
                    email: resultRange[i].getValue('email'),
                    gender: resultRange[i].getText('custentity_gender'),
                    ssn: resultRange[i].getValue('custentity_social_security_num'),
                    phone: resultRange[i].getValue('phone'),
                });
            }


            return {
                customer: customerData,
                dependents: dependents.length > 0 ? dependents : [{ message: "No Dependents Found!" }]
            };
        }
    }

    return ReviewPlanModel;
});
