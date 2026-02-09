/**
 * @NApiVersion 2.1
 * @NModuleScope TargetAccount
 */
define(['N/runtime', 'N/search', 'N/record', 'N/format'], function (runtime, search, record, format) {
    'use strict';
    var MemberEnrollmentLoginPageModel = {
        get: function (request) {
            try {
                var userEmail = request.parameters.email;
                if (!userEmail) {
                    return { success: false, message: "Missing email" };
                }
                var isCustomer = false;
                var stage = null;
                // Search by email
                var customerSearch = search.create({
                    type: search.Type.CUSTOMER,
                    filters: [
                        ['email', 'is', userEmail]
                    ],
                    columns: ['stage']
                });
                var searchResults = customerSearch.run().getRange({ start: 0, end: 1 });
                if (searchResults.length > 0) {
                    stage = searchResults[0].getText('stage');
                    isCustomer = (stage === 'Customer');
                }
                return {
                    success: true,
                    isCustomer: isCustomer,
                    stage: stage
                };
            } catch (ex) {
                log.error({ title: 'Error in get()', details: ex });
                return { success: false, message: ex.message };
            }
        }
    }
    return MemberEnrollmentLoginPageModel;
});
