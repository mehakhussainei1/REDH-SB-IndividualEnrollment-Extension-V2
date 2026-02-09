define('MemberEnrollment.ei1.Dependents.List.Model',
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
     
        function MemberEnrollmentDependentsModel() {
            SCModel.call(this);
     
            this.urlRoot = function urlRoot () {
                return Utils.getAbsoluteUrl(
                    getExtensionAssetsPath(
                        "Modules/Main/SuiteScript2/MemberEnrollment.ei1.Dependents.List.Service.ss"
                    ), true
                )
            }
        }
     
        MemberEnrollmentDependentsModel.prototype = Object.create(SCModel.prototype);
        MemberEnrollmentDependentsModel.prototype.constructor = MemberEnrollmentDependentsModel;
     
        return MemberEnrollmentDependentsModel
    })
