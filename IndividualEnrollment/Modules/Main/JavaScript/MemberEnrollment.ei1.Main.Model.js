define('MemberEnrollment.ei1.Main.Model',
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
     
        function MemberEnrollmentMainModel() {
            SCModel.call(this);
     
            this.urlRoot = function urlRoot () {
                return Utils.getAbsoluteUrl(
                    getExtensionAssetsPath(
                        "Modules/Main/SuiteScript2/MemberEnrollment.ei1.Main.Service.ss"
                    ), true
                )
            }
        }
     
        MemberEnrollmentMainModel.prototype = Object.create(SCModel.prototype);
        MemberEnrollmentMainModel.prototype.constructor = MemberEnrollmentMainModel;
     
        return MemberEnrollmentMainModel
    })
