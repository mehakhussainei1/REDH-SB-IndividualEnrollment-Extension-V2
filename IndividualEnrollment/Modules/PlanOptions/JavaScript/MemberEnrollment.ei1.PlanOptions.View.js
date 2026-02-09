define("MemberEnrollment.ei1.PlanOptions.View", [
  "PageType.Base.View",
  "PlanOptions.tpl",
  "MemberEnrollment.ei1.PlanOptions.Model",
  "Utils"
], function (
  PageTypeBaseView,
  PlanOptions_tpl,
  PlanOptionsModel,
  Utils
) {
  "use strict";


  return PageTypeBaseView.PageTypeBaseView.extend({
    template: PlanOptions_tpl,

    initialize: function initialize() {
      this.model = new PlanOptionsModel();
    },

    beforeShowContent: function beforeShowContent() {
      
      var self = this; // Fix 1: Define self
      
      var container = this.options.container;
      var myModel = this.model;
      var userProfile = container.getComponent("UserProfile");
      var cart = container.getComponent("Cart");

      if (cart) {
        cart.getLines().then(function (lines) {
          for (var i = 0; i < lines.length; i++) {
            cart.removeLine({
              line_id: lines[i].internalid
            });
          }
        });
      }

      return userProfile.getUserProfile().then(function (user) { // Fix 3: Return promise
        self.userInternalId = user.internalid;

        var userDOB = user.customfields.find(
          (field) => field.id === "custentity_dob"
        );

        if (!userDOB || !userDOB.value) { // Fix 2: Use OR condition
          console.error("User DOB not found");
          return false;
        }

        var dob = new Date(userDOB.value);
        var today = new Date();
        self.userAge = today.getFullYear() - dob.getFullYear();

        var monthDiff = today.getMonth() - dob.getMonth();
        if (
          monthDiff < 0 ||
          (monthDiff === 0 && today.getDate() < dob.getDate())
        ) {
          self.userAge--;
        }
        self.vendors = {
          'reef': '64116'
        };

        self.broker = sessionStorage.getItem('broker');
        self.vendorId = '';
        if(self.broker != ''){
          self.vendorId = self.vendors[self.broker];

        }


        return myModel.fetch({ // Fix 3: Ensure promise is returned
          data: {
            userInternalId: self.userInternalId,
            userAge: self.userAge,
            vendorId: self.vendorId
          }
        }).then(function(response) {
          //console.log("Response: ", JSON.stringify(response));
        });
      });
    },

    getContext: function getContext() {
      var attributes = this.model.attributes || {}; // Fix 4: Ensure attributes is not undefined

      var vendorID = this.vendors[this.broker]

      if(this.broker){
        var arrayToReturn = attributes.items.filter(function(item){
          return item.vendor === vendorID;
        })
        attributes.items = arrayToReturn
      }else{
        var arrayToReturn = attributes.items.filter(function(item){
          return item.vendor === '';
        })

        attributes.items = arrayToReturn
      }

      var starterIndex = attributes.items.findIndex(item => item.itemid.toLowerCase() === "starter");
      if (starterIndex !== -1) {
        // Remove the starter item from its position
        let [starterItem] = attributes.items.splice(starterIndex, 1);

        // Push it to the end of the array
        attributes.items.push(starterItem);
      }

      return {
        data: attributes
      };
    },
  });
});
