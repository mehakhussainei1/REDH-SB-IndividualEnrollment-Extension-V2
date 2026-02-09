<style>

    .order-wizard-confirmation-module {
        display: block;
        padding: 35px;
        padding-bottom: 45px;
        background: #fbfbfb;
        border-radius: 32px;
        margin-top: 50px;
        max-width: 600px;
        margin-left:  auto;
        margin-right: auto;
        font-family: 'Montserrat', sans-serif;
        text-align: center;
    }
    .order-wizard-confirmation-module-title {
        color: black;
        margin: 0 0 10px;
        font-family: 'Montserrat', sans-serif;
    }
    .order-wizard-confirmation-module-body {
        color: black;
        font-family: 'Montserrat', sans-serif;
    }
    .order-wizard-confirmation-module-continue {
        display:inline-block;
    }

    .order-wizard-confirmation-module-download-pdf {
        display:inline-block;
        background: none;
        border: none;
        color: #0075c9;
        letter-spacing: unset;
        text-decoration: underline;
    }
    .order-wizard-confirmation-module-download-pdf > span{
        vertical-align: middle;
        padding-left: 10px;
    }
    .order-wizard-confirmation-module-download-pdf:hover,
    .order-wizard-confirmation-module-download-pdf:active,
    .order-wizard-confirmation-module-download-pdf:focus{
        background:inherit;
        color: #0075c9;
    }
    .enroll-now-custom-thanks {
        width: auto;
        padding: 15px 30px;
        font-size: 16px;
        font-weight: bold;
        color: white;
        background-color: #F78D28;
        border-radius: 100px;
        cursor: pointer;
        display: inline-block;
        border: none;
        margin-top: 10px;
    }
    .enroll-now-custom:hover,.enroll-now-custom:focus,.enroll-now-custom:active{
        background-color: #F78D28;
    }
    .pay-success-img-custom{
        margin-bottom: 15px;
    }
</style>

<div class="order-wizard-confirmation-module alert fade in">
	<div class="pay-success-img-custom">
        <img src="{{getThemeAssetsPathWithDefault 'img/payment-success.png'}}" alt="">
	</div>
	<h2 class="order-wizard-confirmation-module-title">{{translate 'You’ve Already Enrolled in a Health Plan.'}}</h2>

	<p class="order-wizard-confirmation-module-body success-msg-custom" >
		Thank you for being a Redirect Health member!
	</p><br>
    <p class="order-wizard-confirmation-module-body success-msg-custom">
        Our records show that you’ve already completed your enrollment in a health plan. At this time, there’s no need to make another purchase.
    </p><br>
    <p class="order-wizard-confirmation-module-body success-msg-custom">
        If you have questions about your current coverage or need help making changes, please call <a class="order-wizard-confirmation-module-download-pdf" href="tel:8886884918">1-888-688-4918</a> to speak with an Enrollment Specialist.
    </p>
</div>
