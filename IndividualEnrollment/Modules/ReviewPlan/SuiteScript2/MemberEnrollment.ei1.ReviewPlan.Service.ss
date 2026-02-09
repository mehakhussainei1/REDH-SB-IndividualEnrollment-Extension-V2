/**
* @NApiVersion 2.x
* @NModuleScope Public
*/
define([
    './MemberEnrollment.ei1.ReviewPlan.Model'
], function (
    ReviewPlanModel
) {
    'use strict';

    function service (context) {
        var response = {};

        switch (context.request.method) {
            case 'GET':
                response = ReviewPlanModel.get(context.request)
                break;

            case 'POST':
                response = ReviewPlanModel.post(context.request)
                break;
                
        }

        context.response.write(JSON.stringify(response));
    }

    return {
        service: service
    }
})