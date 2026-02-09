/**
 * @NApiVersion 2.x
 * @NModuleScope TargetAccount
 */

define(['N/search', 'N/runtime', 'N/record'], function (search, runtime, record) {
    "use strict";

    // Main object
    var MemberEnrollmentMainModel = {
        get: function (request) {
            try {
                var hasSpouse = false;
                var userId = request.parameters.userInternalId ? request.parameters.userInternalId : runtime.getCurrentUser().id;
                var dependentRecordSearchObj = search.create({
                    type: search.Type.CUSTOMER,
                    filters: [
                        ["parent", "anyof", userId],
                        'AND',
                        ['internalid', 'noneof', userId]
                    ],
                    columns: ["custentity_ei1_dependent_relationship"]
                });

                var dependentRecordSearchResult = dependentRecordSearchObj.run();
                var resultRange = dependentRecordSearchResult.getRange({
                    start: 0,
                    end: 25
                });

                if (resultRange.length > 0) {
                    for (var i = 0; i < resultRange.length; i++) {
                        if (resultRange[i].getValue('custentity_ei1_dependent_relationship') == '1') {
                            hasSpouse = true;
                            break;
                        }
                    }
                }

                // Return final result
                return {
                    hasSpouse: hasSpouse
                };
            } catch (ex) {
                log.error({ title: 'Error in fetching dependents for the customer: ', details: ex });
                return {
                    success: false,
                    message: ex.message
                };
            }
        },
    };
    // Export the object
    return MemberEnrollmentMainModel;
});
