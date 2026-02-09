/**
* @NApiVersion 2.x
* @NModuleScope Public
*/
define([
    './MemberEnrollment.ei1.Dependents.List.Model'
], function (
    MemberEnrollmentDependentsModel
) {
    'use strict';

    function service (context) {
        var response = {};

        switch (context.request.method) {
            case 'GET':
                response = MemberEnrollmentDependentsModel.get(context.request)
                break;
        }

        context.response.write(JSON.stringify(response));
    }

    return {
        service: service
    }
})