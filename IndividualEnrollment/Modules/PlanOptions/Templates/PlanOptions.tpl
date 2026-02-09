<style>
    /* General Page Styling */
body {
    background-color: #F0F3F5;
    font-family: 'Montserrat', sans-serif;
    margin: 0;
    padding: 0;
}

/* Main Heading */
.main-p {
    font-family: Montserrat;
    font-weight: 800;
    font-size: 29px;
    line-height: 35.35px;
    text-align: center;
    /* color: #0375C9; */
    color: var(--sc-color-secondary);
}
.main-p1 {
    font-family: Montserrat;
    text-align: center;
    color: #000;
    line-height: 1.6;
    /* opacity: 0.7; */
    font-size: 15px;
    max-width: 1017px;
    width: 100%;
}

/* Wrapper for Layout */
.wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px; /* Space between cards */
    margin-top: 20px;
}

/* Main Card Container */
.main-card {
    max-width: 1017px;
    width: 100%;
    display: flex;
    gap: 24px;
    justify-content: center;
    flex-wrap: wrap;
    border: 1px solid #DAD9D7;
    border-radius: 24px;
    padding: 20px;
    background-color: #FFFFFF;
}

/* New Wrapper for Each Card and Buy Now */
.card-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

/* Individual Card */
.card {
    max-width: 293px;
    width: 100%;
    /* height: 323px; */
    height: 250px;
    border-radius: 24px;
    border: 1px solid #DAD9D7;
    padding: 20px;
    text-align: center;
    background: #FFFFFF;
    box-shadow: 0px 8px 24px -4px #0000000D;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

/* Item Name */
.item-name{
    font-family: Montserrat !important;
    font-weight: 600;
    font-size: 22px;
    line-height: 32px;
    text-align: center;
    color: #000000;
}

/* Item Description */
.item-text {
    font-family: Montserrat !important;
    font-weight: 400;
    font-size: 15px;
    /* line-height: 20px; */
    text-align: center;
    padding-bottom: 10px;
}

/* Price Styling */
.item-price p {
    font-family: Montserrat !important;
    font-weight: 800;
    font-size: 36px;
    line-height: 22px;
    text-align: center;
    /* color: #0075C9; */
    color:var(--sc-color-secondary);
    margin-bottom: 0px;
}

.item-permonth p {
    font-family: Montserrat !important;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    text-align: center;
    color: #A8A8A8;
    margin-top: 5px;
}

/* Plan Details Button */
/* .item-anchor-div {
    width: 159px;
    height: 52px;
    padding: 16px 10px;
    background-color: #4DC7D3;
    border-radius: 100px;
    cursor: pointer;
    margin: 0 auto;
} */

.item-anchor {
    font-family: Montserrat !important;
    font-weight: 700;
    font-size: 16px;
    line-height: 20px;
    text-align: center;
    color: var(--sc-color-primary);
    text-decoration: none;
    /* width: 159px; */
    width: 200px;
    height: 52px;
    padding: 16px 10px;
    background-color: white;
    border-radius: 100px;
    cursor: pointer;
    margin: 0 auto;
    border: 2px solid var(--sc-color-primary);
}

.item-anchor:hover {
    /* color: inherit !important; */
    background-color: var(--sc-color-btn-hover);
    border: 2px solid var(--sc-color-btn-hover);
    color: white;
}

.item-anchor:active {
    background-color: var(--sc-color-btn-hover);
    border: 2px solid var(--sc-color-btn-hover);
    color: white;
}

.item-anchor:focus {
    background-color: var(--sc-color-btn-hover);
    border: 2px solid var(--sc-color-btn-hover);
    color: white;
}

/* Buy Now Button (Below Each Card) */
.item-buynow-div {
    /* width: 159px; */
    width: 200px;
    height: 52px;
    padding: 16px 10px;
    background-color: var(--sc-color-primary);
    border-radius: 100px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 20px;
}

.item-buynow-btn {
    font-family: Montserrat !important;
    font-weight: 700;
    font-size: 16px;
    line-height: 20px;
    text-align: center;
    color: #F0F3F5;
    text-decoration: none;
    background-color: var(--sc-color-primary);
    border: none;
    cursor: pointer;
    width: 100%;
    height: 100%;
    border-radius: 100px;
}

.item-buynow-btn:hover {
    opacity: 0.9;
}

/* Back Button Container */
.back-div-container {
    display: flex;
    width: 100%;
    margin-block: 15px;
}
/* Back Button */
.back-div {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 165px;
    height: 45px;
    border-radius: 24px;
    background: #00000066;
    color: #FFFFFF;
    font-family: Montserrat;
    font-weight: 700;
    font-size: 16px;
    text-decoration: none;
    cursor: pointer;
}
.back-div:hover {
    /* background: #00000099; */
    background-color: #afafaf;
    color:#FFFFFF
}

@media screen and (max-width: 768px) {
    .back-div-container {
        justify-content: center;
    }

    .main-p {
        padding: 0 20px; /* Left & right space */
        text-align: center;
    }
}
@media screen and (min-width: 769px) {
    .back-div-container {
        justify-content: flex-start;
        max-width: 1017px; /* Same width as .main-card */
    }
}

</style>
  

  <!-- Wrapper for Layout -->
<div class="wrapper">
    <!-- <p class="main-p">Plan Options Based on you!</p> -->
    <p class="main-p">Your Health, Your Way:<br>
        Choose a HealthCare Plan That Fits You!</p>
        <p class="main-p1">Ready to enroll in iEverydayCARE®? Make your selection now for a plan that ensures no-costs on routine care, plus in-office appointment scheduling, and 24/7 access to a virtual provider. Simplified support, peace of mind, and a healthier tomorrow start today.</p>
    <div class="main-card">
        {{#if data}}
            {{#with data}}
                {{#each items}}
                    {{#with this}}
                    <!-- Card + Buy Now Wrapper -->
                    <div class="card-wrapper">
                        <div class="card">
                            <!-- <div class="item-name"><p>{{itemid}}</p></div> -->
                            <p class="item-name">{{itemid}}</p>
                            <!-- <div class="item-text"><p>{{{itemDescription}}}</p></div> -->
                            <p class="item-text">{{{itemDescription}}}</p>
                            <div class="item-price"><p>${{onlinePrice}}</p>
                                <div class="item-permonth"><p>per month</p></div>
                            </div>
                        </div>
                        <!-- Buy Now Button (Outside Card, Below Each Card) -->
                        <div class="item-buynow-div" data-action="sidebar-toggle-icon-clickable" data-internal-id="{{internalid}}">
                            <button class="item-buynow-btn">Enroll Now</button>
                        </div>
                        {{#if pdfURL}}
                        <a class="item-anchor" href="{{pdfURL}}" target="_blank">Compare Benefits</a>
                        {{/if}}
                    </div>
                    {{/with}}        
                {{/each}}
            {{/with}}
        {{else}}
            <div>No Item Found!</div>
        {{/if}}
    </div>

    <!-- Back Button -->
<div class="back-div-container">
    <a href="/add-member" class="back-div">Back</a>
</div>

</div>
