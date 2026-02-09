define('MemberEnrollment.ei1.ReviewPlan.Model',
    [
        'SCModel',
        'Utils'
    ],
    function
    (
        SCModelModule,
        Utils
    ) {
        'use strict';
     
        var SCModel = SCModelModule.SCModel;
     
        function ReviewPlanModel () {
            SCModel.call(this);
     
            this.urlRoot = function urlRoot () {
                return Utils.getAbsoluteUrl(
                    getExtensionAssetsPath(
                        "Modules/ReviewPlan/SuiteScript2/MemberEnrollment.ei1.ReviewPlan.Service.ss"
                    ), true
                )
            }
        }
    
        ReviewPlanModel.prototype = Object.create(SCModel.prototype);
     
        ReviewPlanModel.prototype.constructor = ReviewPlanModel;
     
        return ReviewPlanModel
    })
