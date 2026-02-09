/**
* @NApiVersion 2.x
* @NModuleScope Public
*/
define([
    './MemberEnrollment.ei1.PlanOptions.Model'
], function (
    PlanOptionsModel
) {
    'use strict';

    function service (context) {
        var response = {};

        switch (context.request.method) {
            case 'GET':
                response = PlanOptionsModel.get(context.request)
                break;

            // case 'POST':
            //     response = PlanOptionsModel.post(context.request)
            //     break;
                
        }

        context.response.write(JSON.stringify(response));
    }

    return {
        service: service
    }
})