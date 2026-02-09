/**
 * @NApiVersion 2.1
 * @NModuleScope TargetAccount
 */
define(['N/runtime', 'N/search', 'N/record', 'N/format'], function (runtime, search, record, format) {
    'use strict';

    var MemberEnrollmentDependentsModel = {
        get: function (request) {
            try {
                if (!request.parameters.deleteRecord) {
                    var userId = request.parameters.userId ? request.parameters.userId : runtime.getCurrentUser().id;
        
                    if (!userId) {
                        return { success: false, message: "No user ID found" };
                    }
        
                    var dependentsSearch = search.create({
                        type: search.Type.CUSTOMER,
                        filters: [
                        ['parent', 'anyof', userId],
                        'AND',
                        ['internalid', 'noneof', userId]
                        ],
                        columns: [
                            'internalid',
                            'firstname',
                            'lastname',
                            'custentity_social_security_num',
                            'custentity_dob',
                            'custentity_ei1_dependent_relationship'
                        ]
                    }).run().getRange({ start: 0, end: 20 });
        
                    if (dependentsSearch.length === 0) {
                        return "No dependent found for this user." ;
                    }
        
                    var dependentsList = [];

                    for (var i = 0; i < dependentsSearch.length; i++) {
                        if (dependentsSearch[i].getValue("custentity_ei1_dependent_relationship") == "1") {
                            dependentsList.unshift({
                                internalid: dependentsSearch[i].id,
                                firstName: dependentsSearch[i].getValue("firstname"),
                                lastName: dependentsSearch[i].getValue("lastname"),
                                relationShip: "Spouse",
                                dateofBirth: dependentsSearch[i].getValue("custentity_dob"),
                                socialSecurity: dependentsSearch[i].getValue("custentity_social_security_num")
                            })
                        }
                        else {
                            dependentsList.push({
                                internalid: dependentsSearch[i].id,
                                firstName: dependentsSearch[i].getValue("firstname"),
                                lastName: dependentsSearch[i].getValue("lastname"),
                                relationShip: "Child",
                                dateofBirth: dependentsSearch[i].getValue("custentity_dob"),
                                socialSecurity: dependentsSearch[i].getValue("custentity_social_security_num")
                                
                            })
                        }
                    }
        
                    return dependentsList;
                } 
                else if (request.parameters.deleteRecord){
                    var dependentId = request.parameters.dependentId;

                    if(!dependentId){
                        return "No dependent id found";
                    }

                    var deletedRecord = record.delete({
                        type: record.Type.CUSTOMER,
                        id: dependentId
                    });

                    if(!deletedRecord){
                        return "Error Deleting record";
                    }
                    else{
                        return true;
                    }
                }
            } catch (ex) {
                log.error({ title: 'Error in fetching dependents', details: ex });
                return {
                    success: false,
                    message: ex.message
                };
            }
        },
        

        delete: function (request) {
            var dependentId = request.parameters.dependentId;

            if (!dependentId) {
                return "No dependent id found";
            }

            var deletedRecord = record.delete({
                type: record.Type.CUSTOMER,
                id: dependentId
            });

            if (deletedRecord) {
                return "Record successfully deleted: ", deletedRecord;
            }
            else {
                return "Could not delete the record for dependent : ", dependentId;
            }
        }
    }


    return MemberEnrollmentDependentsModel;
});
