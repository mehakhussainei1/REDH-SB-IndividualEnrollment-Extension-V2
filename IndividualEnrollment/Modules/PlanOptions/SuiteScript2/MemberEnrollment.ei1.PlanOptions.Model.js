/**
 * @NApiVersion 2.x
 * @NModuleScope TargetAccount
 */

define(['N/search', 'N/runtime'], function (search, runtime) {
    "use strict";

    // Main object
    var PlanOptionsModel = {
        get: function (request) {
            var age = parseInt(request.parameters.userAge, 10);
            var userId =request.parameters.userInternalId ? request.parameters.userInternalId : runtime.getCurrentUser().id;

            var dependentRecordSearchObj = search.create({
                type: search.Type.CUSTOMER,
                filters: [
                    //["custrecord_ei1_primary_member", "anyof", request.parameters.userInternalId],
                    ["parent", "anyof", userId],
                    "AND",
                    ['internalid', 'noneof', userId]
                ],
                columns: ["firstname", "lastname", "custentity_ei1_dependent_relationship"]
            });

            var dependentRecordSearchResult = dependentRecordSearchObj.run();
            var resultRange = dependentRecordSearchResult.getRange({
                start: 0,
                end: 10
            });

            var ToReturn = [];
            for (var i = 0; i < resultRange.length; i++) {
                ToReturn.push({
                    name: resultRange[i].getValue('firstname') + " " + resultRange[i].getValue('lastname'),
                    relationship: resultRange[i].getValue('custentity_ei1_dependent_relationship'),
                });
            }

            // Agar dependents nahi mile tu return
            // if (ToReturn.length === 0) {
            //     return { message: "No Record Found!" };
            // }

            // Get product component code
            var age_band = ageBand(age);

            // Get family tier component code
            var coverage_tier = coverageTier(ToReturn);

            //Item search
            var itemSearchObj = search.create({
                type: search.Type.ITEM,
                filters: [
                    ["isonline", "is", "T"],
                    "AND",
                    ["custitem_ei1_age_band", "anyof", age_band],
                    "AND",
                    ["custitem_ei1_fam_tier_comp_code", "anyof", coverage_tier]
                ],
                columns: [
                    search.createColumn({
                        name: "internalid",
                    }),
                    search.createColumn({
                        name: "itemid",
                    }),
                    search.createColumn({
                        name: "storedescription",
                    }),
                    search.createColumn({
                        name: "onlineprice",
                        sort: search.Sort.ASC
                    }),
                    "internalid",
                    "itemid",
                    "storedescription",
                    "onlineprice",
                    "custitem_ei1_pdf_url",
                    "custitem_ei1_broker"   
                ]
            });

            var itemSearchResult = itemSearchObj.run();
            var itemResultRange = itemSearchResult.getRange({
                start: 0,
                end: 10
            });
            var itemsToReturn = [];
            for (var j = 0; j < itemResultRange.length; j++) {
                itemsToReturn.push({
                    internalid: itemResultRange[j].getValue('internalid'),
                    itemid: itemResultRange[j].getValue('itemid'),
                    itemDescription: itemResultRange[j].getValue('storedescription'),
                    onlinePrice: Math.floor(parseFloat(itemResultRange[j].getValue('onlineprice'))),
                    pdfURL: itemResultRange[j].getValue('custitem_ei1_pdf_url'),
                    vendor:itemResultRange[j].getValue('custitem_ei1_broker')
                });
            }

            // Return final result including item search
            return {
                dependents: ToReturn,
                age: age,
                ageBand: age_band,
                coverageTier: coverage_tier,
                items: itemsToReturn // Added Item search results
            };
        },
    };

    // Product component code function
    function ageBand(age) {
        if (age >= 0 && age <= 44) {
            //return "18A44";
            return "1";
        }
        if (age >= 45 && age <= 59) {
            //return "45A59";
            return "2";
        }
        if (age >= 60) {
            //return "60A64";
            return "3";
        }
        return "No Match";
    }

    // Family tier component code function
    function coverageTier(ToReturn) {
        var has1 = false;
        var has2 = false;

        ToReturn.forEach(function (obj) {
            if (obj.relationship === "1") {
                has1 = true;
            }
            if (obj.relationship === "2") {
                has2 = true;
            }
        });

        if (has1 && has2) {
            //return "EF";
            return "4";
        }
        if (has1) {
            //return "ES";
            return "2";
        }
        if (has2) {
            //return "EC";
            return "3";
        }
        //return "EE";
        return "1";
    }

    // Export the object
    return PlanOptionsModel;
});
