define("MemberEnrollment.ei1.MemberEnrolled.Main", [
    "MemberEnrollment.ei1.MemberEnrolled.View"
], function (MemberEnrolledView) {
    "use strict";

    return {
        mountToApp: function (container) {
            var PageType = container.getComponent("PageType");            

            if (PageType) {
                PageType.registerPageType({
                    name: "MemberEnrolled",
                    routes: ["member-enrolled"],
                    view: MemberEnrolledView,
                    defaultTemplate: {
                        name: "MemberEnrolled.tpl",
                        displayName: "Member Enrolled",
                    },
                    options: {
                        container: container
                    }
                });
            }           
        }
    };
});
