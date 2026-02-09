/**
 * @NApiVersion 2.1
 * @NModuleScope TargetAccount
 */
define(['N/runtime', 'N/search', 'N/record', 'N/format'], function (runtime, search, record, format) {
    'use strict';

    var MemberEnrollmentAddDependentModel = {
        post: function (request) {
            try {
                var body = JSON.parse(request.body);
                
                if (!body.dependentId) {
                    var dateOfBirth = format.parse({
                        value: body.objToReturn.dateOfBirth,
                        type: format.Type.DATE
                    });
        
                    var depRecord = record.create({
                        type: record.Type.CUSTOMER
                    });

                    depRecord.setValue({
                        fieldId: 'isperson',
                        value: 'T'
                    });

                    depRecord.setValue({
                        fieldId: 'glommedname',
                        value: body.objToReturn.firstName + ' ' + body.objToReturn.lastName
                    });
        
                    depRecord.setValue({
                        fieldId: 'entityid',
                        value: body.objToReturn.firstName + ' ' + body.objToReturn.lastName
                    });

                    depRecord.setValue({
                        fieldId: 'firstname',
                        value: body.objToReturn.firstName
                    });

                    depRecord.setValue({
                        fieldId: 'lastname',
                        value: body.objToReturn.lastName
                    });
        
                    depRecord.setValue({
                        fieldId: 'custentity_dob',
                        value: dateOfBirth
                    });

                    depRecord.setValue({
                        fieldId: 'custentity_ei1_dependent_relationship',
                        value: body.objToReturn.relation //spouse
                    })
        
                    depRecord.setValue({
                        fieldId: 'parent',
                        value: runtime.getCurrentUser().id
                        // value: 63451
                    });
        
                    depRecord.setValue({
                        fieldId: 'email',
                        value: body.objToReturn.email
                    });
        
                    depRecord.setValue({
                        fieldId: 'custentity_gender',
                        value: body.objToReturn.gender
                    });
        
                    depRecord.setValue({
                        fieldId: 'phone',
                        value: body.objToReturn.phone
                    });
        
                    depRecord.setValue({
                        fieldId: 'custentity_social_security_num',
                        value: body.objToReturn.ssn
                    });
        
                    depRecord.save();
                    
                    return {
                        success: true,
                        message: 'Records updated'
                    };
        
                } 
                else {
        
                    var dateOfBirth = format.parse({
                        value: body.objToReturn.dateOfBirth,
                        type: format.Type.DATE
                    });
        
                    var depRecord = record.load({
                        type: record.Type.CUSTOMER,
                        id: body.dependentId
                    });

                    depRecord.setValue({
                        fieldId: 'firstname',
                        value: body.objToReturn.firstName
                    });

                    depRecord.setValue({
                        fieldId: 'lastname',
                        value: body.objToReturn.lastName
                    });

                    depRecord.setValue({
                        fieldId: 'isperson',
                        value: 'T'
                    });
        
                    depRecord.setValue({
                        fieldId: 'entityid',
                        value: body.objToReturn.firstName + ' ' + body.objToReturn.lastName
                    });

                    // depRecord.setValue({
                    //     fieldId: 'companyname',
                    //     value: body.objToReturn.firstName + ' ' + body.objToReturn.lastName
                    // });
        
                    depRecord.setValue({
                        fieldId: 'glommedname',
                        value: body.objToReturn.firstName + ' ' + body.objToReturn.lastName
                    });
        
                    depRecord.setValue({
                        fieldId: 'custentity_dob',
                        value: dateOfBirth
                    });
        
                    depRecord.setValue({
                        fieldId: 'parent',
                        value: runtime.getCurrentUser().id
                        // value:63451
                    });
        
                    depRecord.setValue({
                        fieldId: 'email',
                        value: body.objToReturn.email
                    });
        
                    depRecord.setValue({
                        fieldId: 'custentity_gender',
                        value: body.objToReturn.gender
                    });

                    depRecord.setValue({
                        fieldId: 'custentity_ei1_dependent_relationship',
                        value: body.objToReturn.relation //spouse
                    })
        
                    depRecord.setValue({
                        fieldId: 'phone',
                        value: body.objToReturn.phone
                    });
        
                    depRecord.setValue({
                        fieldId: 'custentity_social_security_num',
                        value: body.objToReturn.ssn
                    });
        
                    depRecord.save();
        
                    return {
                        success: true,
                        message: 'Records updated'
                    };
                }
            } catch (ex) {
                log.error({ title: 'Error in saving record', details: ex });
                return {
                    success: false,
                    message: ex.message
                };
            }
        },
        
        get: function (request) {
            try {
                var dependentId = request.parameters.internalid;
                if (!dependentId) {
                    throw new Error('Dependent internal ID is required');
                }
        
                var customerRecord = record.load({
                    type: record.Type.CUSTOMER,
                    id: dependentId
                });
        
                var dateOfBirth = customerRecord.getValue({ fieldId: 'custentity_dob' });
                var formattedDateOfBirth = dateOfBirth? format.format({
                        value: dateOfBirth,
                        type: format.Type.DATE
                    }): '';
        
                var dependentData = {
                    internalid: customerRecord.id,
                    firstName: customerRecord.getValue({ fieldId: 'firstname' }),
                    lastName: customerRecord.getValue({ fieldId: 'lastname' }),
                    email: customerRecord.getValue({ fieldId: 'email' }),
                    phoneNumber: customerRecord.getValue({ fieldId: 'phone' }),
                    socialSecurity: customerRecord.getValue({ fieldId: 'custentity_social_security_num' }),
                    dateOfBirth: formattedDateOfBirth,
                    gender: customerRecord.getValue({ fieldId: 'custentity_gender' })
                };
        
                return dependentData;
        
            } catch (ex) {
                log.error({ title: 'Error in GET - Loading dependent record', details: ex });
                return {
                    success: false,
                    message: ex.message
                };
            }
        }
        
    }


    return MemberEnrollmentAddDependentModel;
});
