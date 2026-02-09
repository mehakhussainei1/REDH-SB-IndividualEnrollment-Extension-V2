define("MemberEnrollment.ei1.PlanOptions.Main", ["Handlebars", "MemberEnrollment.ei1.PlanOptions.View",], function (Handlebars, PlanOptionsView) {
  "use strict";

  return {
    mountToApp: function (container) {
      coverageTypeHelper();
      var PageType = container.getComponent("PageType");
      var layout = container.getComponent('Layout');
      var cart = container.getComponent('Cart');


      // Prevent item from being added globally
      cart.on("beforeAddLine", function (line) {
        return cart.getLines().then(function (lines) {
          if (lines.length > 0) {
            return Promise.reject("Only one item allowed in cart.");
          }
          return Promise.resolve(); // Allow addition if cart is empty
        });
      });
      var reviewPage = '/review-plans/';
      // var reviewPage = 'https://redh-sb2.ei1dev.com/sca-dev-2024-2-0/shopping-local.ssp#/review-plans/';


      if (PageType) {
        PageType.registerPageType({
          name: "PlanOptions",
          routes: ["plan-options"],
          view: PlanOptionsView,
          defaultTemplate: {
            name: "PlanOptions.tpl",
            displayName: "Plan Options",
          },
          options: {
            container: container,
          },
        });
      }

      layout.addToViewEventsDefinition(
        'MemberEnrollment.ei1.PlanOptions.View',
        'click [data-action="sidebar-toggle-icon-clickable"]',
        function (event) {
          var $target = jQuery(event.currentTarget);
          var internalid = $target.data("internal-id");


          if (!internalid) {
            console.error("Internal ID not found!");
            return;
          }


          cart.getLines().then(function (lines) {
            if (lines.length > 0) {
              alert("You are not allowed to order more than 1 item");
              return false;
            }
            else {
              cart
              .addLine({
                line: {
                  quantity: 1,
                  item: {
                    internalid: internalid,
                  }
                }
              }).then(function () {
                window.location.href = reviewPage + internalid;
              }).catch(function (error) {
                console.error("Error adding item to cart:", error);
              });
            }
          });
        }
      );
    },
  };
  function coverageTypeHelper() {
    Handlebars.registerHelper('coverageTypeHandlebar', function (comp_code) {
      var coverageType = '';

      switch (comp_code) {
        case "PC":
          coverageType = "Primary Member + Child(ren)";
          break;
        case "PM":
          coverageType = "Primary Member Only";
          break;
        case "PS":
          coverageType = "Primary Member + Spouse";
          break;
        case "PF":
          coverageType = "Primary Member + Family";
          break;
        default:
          coverageType = "Unknown"; // Default value agar koi match na mile
      }

      return new Handlebars.SafeString(coverageType);
    });
  }
});
