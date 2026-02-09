/**
* @NApiVersion 2.x
* @NModuleScope Public
*/
define([
    './MemberEnrollment.ei1.Main.Model'
], function (
    MemberEnrollmentMainModel
) {
    'use strict';

    function service (context) {
        var response = {};

        switch (context.request.method) {
            case 'GET':
                response = MemberEnrollmentMainModel.get(context.request)
                break;
        }

        context.response.write(JSON.stringify(response));
    }

    return {
        service: service
    }
})