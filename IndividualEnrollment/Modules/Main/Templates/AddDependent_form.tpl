<link rel="stylesheet" href="https://code.jquery.com/ui/1.14.1/themes/base/jquery-ui.css">
<link rel="stylesheet" href="/resources/demos/style.css">
<style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap');
    
    body {
        background-color: #F0F3F5;
        font-family: 'Montserrat', sans-serif;
        margin: 0;
        padding: 0;
    }

    
    .main-heading{
        text-align: center;
        font-family: 'Montserrat', sans-serif;
    }

    .spouse-dep-only-txt {
        /* color: #9E9E9E; */
        font-weight: 330;
        font-size: 14px;
        margin-bottom: 10px;
        font-family: 'Montserrat', sans-serif;
        padding: 0px ;
    }

    h2 {
        font-size: 24px;
        margin-bottom: 20px;
        color: var(--sc-color-secondary);
        font-weight: 800;
        font-family: 'Montserrat', sans-serif;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 20px;

    }

    .member-enrollment-form {
        width: 40%;
        margin: 0 auto;
    }
    
    .personal-info{
        background-color: #ffffff;
        border-radius: 24px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        padding: 20px;
        margin-bottom: 20px;
    }
    
    legend {
        font-size: 19px;
        font-weight: 600;
        color: #000;
        padding-bottom: 20px;
    }
    
    h4 {
        padding: 20px 0 10px;
        font-size: 18px;
        font-weight: 500;
        color: #000;
    }
    
    .form-row {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 15px;
    }
    
    .form-row input,
    .form-row select {
        width: 100%;
        padding: 12px;
        border: 1px solid #0000001c;
        border-radius: 12px;
        font-size: 14px;
        color: #0000007c;
        position: relative;
    }
    
    .form-row .input-with-icon {
        position: relative;
    }
    
    .form-row .input-with-icon input {
        padding-right: 40px;
    }
    
    .form-row .input-with-icon i {
        position: absolute;
        right: 12px;
        top: 67%;
        transform: translateY(-80%);
        font-size: 18px;
        color: #a1a1a1;
        display: flex;
        cursor: pointer;
    }
    
    .gender-options {
        display: flex;
        gap: 10px;
    }
    
    .gender-option {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: 1px solid #ccc;
        border-radius: 100px;
        font-size: 16px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .gender-option input[type="radio"] {
        display: none;
    }
    
    .gender-option span {
        font-size: 16px;
        color: #0000007c;
        padding: 10px 20px;
    }
    
    .gender-option span i {
        display: none;
    }
    
    .gender-option input[type="radio"]:checked + span {
        background-color: var(--sc-color-light-shade);
        border: 1px solid var(--sc-color-secondary);
        /* border: 1px solid #0075c9; */
        border-radius: 100px;
        font-weight: bold;
        color: var(--sc-color-secondary);
    }
    
    .gender-option input[type="radio"]:checked + span i {
        display: inline-block;
        margin-right: 6px;
    }
    
    select {
        -webkit-appearance: none;
        -moz-appearance: none;
        appearance: none;
        padding-right: 40px;
        background: url('data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140"%3E%3Cpath fill="%230000007c" d="M70 110l50-60H20z"/%3E%3C/svg%3E') no-repeat right 10px center;
        background-size: 20px 20px;
    }
    
    
    .button-row {
        flex: 2;
        margin-left: auto;
        margin-bottom: 20px;
        display: flex;
        justify-content: space-between;
    }
    
    button {
        width: auto;
        padding: 15px 40px;
        font-size: 16px;
        font-weight: bold;
        color: white;
        background-color: var(--sc-color-btn);
        border: none;
        border-radius: 100px;
        cursor: pointer;
    }
    
    button.cancel {
        background-color: #9E9E9E;
        color: #ffffff;
    }
    
    .submit:hover {
        background-color: var(--sc-color-btn-hover);
    }
    
    button.cancel:hover {
        background-color: #a5a5a5;
    }

    .button-grp {
      margin: 20px 0;
    }

    .add-dependent-button {
        background-color: #ffffff;
        /* border: 1px solid #ddd; */
        border-radius: 24px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        padding: 20px 18px;
        margin-bottom: 20px;
        font-size: 16px;
        font-weight: 600;
        /* color: #0075C9; */
        color: var(--sc-color-secondary);
        cursor: pointer;
        text-decoration: none;
        text-align: center;
        font-family: 'Montserrat', sans-serif;
        display: flex;
        justify-content: space-between; 
        align-items: center; 
    }

    .icon {
        font-size: 20px;
        /* color: #1474c6; */
        color: var(--sc-color-secondary);
        background-color: #0075c924;
        border-radius: 50%;
        width: 26px; 
        height: 26px; 
        display: flex;
        justify-content: center;
        align-items: center;
    }


    .add-dependent-button:hover {
      background-color: #e8f1fb;
    }

    .add-dependent-button .icon {
      font-size: 20px;
      /* color: #1474c6; */
      color: var(--sc-color-secondary);
      background-color: #0075c924;
      border-radius: 50%;
      width: 34px;
      height: 34px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .deleteDependentBtn {
      all:unset;
      padding-bottom: 20px; 
      color: red; 
      text-decoration: underline; 
      cursor: pointer; 
      display: inline; 
      font-size: 15px;
    }

    .deleteSpouseBtn{
      all:unset;
      padding-bottom: 20px; 
      color: red; 
      text-decoration: underline; 
      cursor: pointer; 
      display: inline; 
      font-size: 15px;
    }

    .first-form-delete-btn {
        all:unset;
        /* padding-bottom: 20px;  */
        color: red; 
        text-decoration: underline; 
        cursor: pointer; 
        display: inline; 
        font-size: 15px;    
    }

    .add-dependent-fields-required{
        color: red;
        margin-left: 4px;
    }

    input, textarea, select, button {
        -webkit-tap-highlight-color: transparent;
        outline: none;
    }

    input:focus, textarea:focus, select:focus, button:focus {
        outline: none;
        box-shadow: none;
    }

   
    /* Responsive Design */
    @media (max-width: 1280px) {
        .form-container {
            flex-direction: column-reverse;
            /* align-items: center; */
            gap: 30px;
        }
    
        .member-enrollment-form {
            width: 90%;
            margin-left: auto;
        }
    
        .content-right {
            flex: 0 0 100%;
            margin-right: 0;
        }
    }
    
    @media (max-width: 768px) {
        .form-row {
            flex-direction: column;
        }
    
        .button-row {
            flex-direction: column;
            gap: 15px;
        }

        .member-enrollment-form {
            width: 90%;
            margin-left: auto;
        }
    
        button {
            width: 100%;
        }
    
        .gender-options {
            flex-direction: column;
        }
        
        .gender-option input[type="radio"]:checked + span {
            display: flex;
            flex: auto;
            justify-content: center;
        }
    
    }
    
    @media (max-width: 480px) {
        h2 {
            font-size: 20px;
        }

        .form-container {
            padding: 15px;
        }
    
        .button-container{
            display: block;
        }
    }

    .custom-error-message{
        display: none;
    }

    input:-webkit-autofill {
        background-color: white !important;
        box-shadow: 0 0 0px 1000px white inset !important;
    }
    </style>
    
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" rel="stylesheet">
    <h2>
        {{#if isSpouse}}Let's add your spouse now.{{/if}}
        {{#if isChild}}Let’s add your child now.{{/if}}
    </h2>
    
    <div class="member-enrollment-form" >
        <div class="alert-placeholder" data-type="alert-placeholder"></div>
        <form>
        <div class="form1">
            {{#if isSpouse}}<div class="personal-info spouse-section">{{/if}}
            {{#if isChild}}<div class="personal-info">{{/if}}          
                <fieldset>
                    <legend>
                        {{#if isSpouse}}Spouse{{/if}}
                        {{#if isChild}}Child{{/if}}
                    </legend>
                    <h4>Personal Information</h4>
                    <div class="form-row" data-validation="control-group">
                        <div style="flex: 1;" data-validation="control">
                            <label for="first-name">First Name<small class="add-dependent-fields-required">*</small></label>
                            <input class="custom-form-input" type="text" id="first-name" name="addMemberFirstName_{{#if isSpouse}}spouse{{else}}dep{{/if}}" value="{{model.firstName}}" placeholder="John" required>
                            <p class="custom-error-message" data-validation-error="block" id="first-name-error">First Name is required</p>
                        </div>
                        <div style="flex: 1;" data-validation="control">
                            <label for="last-name">Last Name<small class="add-dependent-fields-required">*</small></label>
                            <input class="custom-form-input" type="text" id="last-name" name="addMemberLastName_{{#if isSpouse}}spouse{{else}}dep{{/if}}" value="{{model.lastName}}" placeholder="Doe" required>
                            <p class="custom-error-message" data-validation-error="block" id="last-name-error">Last Name is required</p>
                        </div>
                    </div>
                    <div class="form-row" data-validation="control-group">
                    <div style="flex: 1;" data-validation="control">
                            <label for="email">Email Address{{#if isSpouse}}<small class="add-dependent-fields-required">*</small>{{else}} (Optional){{/if}}</label>
                            <input class="custom-form-input" type="email" id="email" name="addMemberEmail_{{#if isSpouse}}spouse{{else}}dep{{/if}}" value="" placeholder="john.doe@example.com" {{#if isSpouse}}required{{/if}}>
                            <p class="custom-error-message" data-validation-error="block" id="email-error">Valid Email Address is required</p>
                        </div>
                        <div style="flex: 1;">
                            <label for="ssn">Social Security Number<small class="add-dependent-fields-required">*</small></label>
                            <input class="custom-form-input" type="text" id="ssn" maxlength="11" name="addMemberSSN_{{#if isSpouse}}spouse{{else}}dep{{/if}}" value="{{model.socialSecurity}}" placeholder="XXX-XX-XXXX" required>
                            <p class="custom-error-message" data-validation-error="block" id="ssn-error">Valid Social Security Number is required</p>
                        </div>
                    </div>
                    <div class="form-row" data-validation="control">
                        <div class="input-with-icon" style="flex: 1;" data-validation="control">
                            <label for="dob">Date of Birth<small class="add-dependent-fields-required">*</small></label>
                            <div style="position: relative;">
                                <input class="custom-form-input date-of-birth" type="text" id="dob" name="addMemberDOB_{{#if isSpouse}}spouse{{else}}dep{{/if}}" value="{{model.dateOfBirth}}" placeholder="MM/DD/YYYY" required>
                                <!-- <i class="fa fa-calendar"></i>-->
                            </div>
                            <p class="custom-error-message" data-validation-error="block" id="dob-error">Date of Birth is required</p>
                        </div>
                        <div style="flex: 1;" data-validation="control">
                            <label for="phone">Phone Number {{#if isSpouse}}<small class="add-dependent-fields-required">*</small>{{else}}(Optional){{/if}}</label>
                            <input class="custom-form-input" maxlength="14" type="tel" id="phone" name="addMemberPhone_{{#if isSpouse}}spouse{{else}}dep{{/if}}" placeholder="(XXX) XXX-XXXX" value="{{model.phoneNumber}}" {{#if isSpouse}}required{{/if}}>
                            <p class="custom-error-message" data-validation-error="block" id="phone-error">Valid Phone Number is required</p>
                        </div>
                    </div>
        
                    <h4>Gender<small class="add-dependent-fields-required">*</small></h4>
                    <div class="form-row" data-validation="control-group">
                        <div class="gender-options" data-validation="control-group">
                            <label class="gender-option">
                                <input type="radio" name="addMemberGender_{{#if isSpouse}}spouse{{else}}dep{{/if}}" value="1" checked>
                                <span><i class="fa fa-check" style="color: var(--sc-color-secondary); margin-right:6px"></i>Male</span>
                            </label>
                            <label class="gender-option">
                                <input type="radio" name="addMemberGender_{{#if isSpouse}}spouse{{else}}dep{{/if}}" value="2">
                                <span><i class="fa fa-check" style="color: var(--sc-color-secondary); margin-right:6px"></i>Female</span>
                            </label>
                            <label class="gender-option">
                                <input type="radio" name="addMemberGender_{{#if isSpouse}}spouse{{else}}dep{{/if}}" value="3">
                                <span><i class="fa fa-check" style="color: var(--sc-color-secondary); margin-right:6px"></i>Other</span>
                            </label>
                        </div>
                    </div>
                </fieldset>
            </div>
        </div>
    
        <div class="button-row">
            <a href="add-member"><button type="button" class="cancel">Cancel</button></a>
            <button type="submit" class="submit">Save and Continue</button>
        </div>
    </form>
    </div>


  <script src="https://code.jquery.com/jquery-3.7.1.js"></script>
  <script src="https://code.jquery.com/ui/1.14.1/jquery-ui.js"></script>
    <script>
         $(document).ready(function () {
             $(".date-of-birth").datepicker({
                 dateFormat: "mm/dd/yy",
                 changeMonth: true,
                 changeYear: true
             });
            });
        
    
        //     $(".fa-calendar").on("click", function () {
        //         $(this).siblings(".date-of-birth").datepicker("show");
        //     });
        // });
    
        // === SSN Auto-Format and Validation ===
        var ssnInput = document.getElementById('ssn');
        var ssnErrorMsg = document.getElementById('ssn-error');
    
        ssnInput.addEventListener('input', function () {
            var value = ssnInput.value.replace(/\D/g, ''); // Remove non-digits
            if (value.length > 3 && value.length <= 5) {
                value = value.slice(0, 3) + '-' + value.slice(3);
            } else if (value.length > 5) {
                value = value.slice(0, 3) + '-' + value.slice(3, 5) + '-' + value.slice(5, 9);
            }
            ssnInput.value = value;
        });
    
        ssnInput.addEventListener('blur', function () {
            var pattern = /^\d{3}-\d{2}-\d{4}$/;
            if (!pattern.test(ssnInput.value)) {
                ssnErrorMsg.style.display = 'inline-block';
            } else {
                ssnErrorMsg.style.display = 'none';
            }
        });
    
        // === Date of Birth Auto-Format and Validation ===
        var dateInput = document.getElementById('dob');
        var dateErrorMsg = document.getElementById('dob-error');

        if (window.innerWidth < 992) {
        // Desktop → keep type="text" for jQuery UI calendar
        dateInput.type = "text";
        $(dateInput).datepicker({
            
            changeMonth: true,
            changeYear: true
        });
}
    
        dateInput.addEventListener('input', function () {
            var value = dateInput.value.replace(/\D/g, ''); // Remove non-digits
    
            if (value.length > 2 && value.length <= 4) {
                value = value.slice(0, 2) + '/' + value.slice(2);
            } else if (value.length > 4) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4) + '/' + value.slice(4, 8);
            }
            dateInput.value = value;
        });
    
        dateInput.addEventListener('blur', function () {
            if (!dateInput.value) {
                // Don’t show error while empty, just let user continue
                dateErrorMsg.style.display = 'none';
                return;
            }
            
            var pattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
            if (!pattern.test(dateInput.value)) {
                dateErrorMsg.style.display = 'inline-block';
            } else {
                dateErrorMsg.style.display = 'none';
            }
        });
    </script>
    
    