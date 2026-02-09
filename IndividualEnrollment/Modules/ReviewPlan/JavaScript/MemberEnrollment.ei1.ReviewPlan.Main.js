define("MemberEnrollment.ei1.ReviewPlan.Main", [
    "MemberEnrollment.ei1.ReviewPlan.View", "MemberEnrollment.ei1.ItemDetails.View"
], function (ReviewPlanView) {
    "use strict";

    return {
        mountToApp: function (container) {
            var PageType = container.getComponent("PageType");
            var layout = container.getComponent('Layout');
            var cart = container.getComponent("Cart");

            var environment = container.getComponent('Environment');
      
            if (!environment) {
              console.error("Environment component not found!");
              return;
            }
            var checkoutURL = environment.getSiteSetting().touchpoints.checkout;

            if (!cart) {
                console.error("Cart component not found!");
                return;
            }

            layout.addToViewEventsDefinition(
                'MemberEnrollment.ei1.ReviewPlan.View',
                'click [data-action="continue-button-functionality"]',
            function(event){
                var $target = jQuery(event.currentTarget); 
                window.location.href = checkoutURL;        
            })

            if (PageType) {
                PageType.registerPageType({
                    name: "ReviewPlan",
                    routes: ["review-plans/:id"],
                    view: ReviewPlanView,
                    defaultTemplate: {
                        name: "ReviewPlan.tpl",
                        displayName: "Review Plan",
                    },
                    options: {
                        container: container
                    }
                });
            }
            
            layout.addToViewEventsDefinition(
                'MemberEnrollment.ei1.ItemDetails.View',
                'click [data-action="edit-remove-plan"]',
                function(event) {
                    var $targetevent = jQuery(event.currentTarget); 
                    var internalid = $targetevent.data("internal-id"); 
            
            
                    if (!internalid) {
                        console.error("Internal ID not found!");
                        return;
                    }
                   
                    cart.getLines().then(function(lines) {                       
                        for (i=0; i < lines.length; i++) {
                            cart.removeLine({
                                line_id: lines[i].internalid
                            }).then(function() {
                                window.location.href = "/plan-options";
                            });
                        }
                    });
                }
              );
        }
    };
});
