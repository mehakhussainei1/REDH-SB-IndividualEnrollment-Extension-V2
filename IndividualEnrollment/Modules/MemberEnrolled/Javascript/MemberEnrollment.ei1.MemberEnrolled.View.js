define('MemberEnrollment.ei1.MemberEnrolled.View', [
    'PageType.Base.View',
    'MemberEnrolled.tpl'
], function (
    PageTypeBaseView,
    memberenrolled_tpl
) {
    'use strict';

    return PageTypeBaseView.PageTypeBaseView.extend({
        template: memberenrolled_tpl,

        // getContext: function getContext () {
        //     return {
        //         message: 'Hello World!'
        //     }
        // }
    })
});
