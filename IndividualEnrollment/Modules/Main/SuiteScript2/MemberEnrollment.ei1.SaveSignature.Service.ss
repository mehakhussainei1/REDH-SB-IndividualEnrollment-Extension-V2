/**
* @NApiVersion 2.x
* @NModuleScope Public
*/
define([
    './MemberEnrollment.ei1.SaveSignature.Model'
], function (
    SaveSignatureModel
) {
    'use strict';

    function service (context) {
        var response = {};

        switch (context.request.method) {
            case 'GET':
                response = SaveSignatureModel.get(context.request)
                break;
                
            case 'POST':
                response = SaveSignatureModel.post(context.request)
                break;
        }

        context.response.write(JSON.stringify(response));
    }

    return {
        service: service
    }
})