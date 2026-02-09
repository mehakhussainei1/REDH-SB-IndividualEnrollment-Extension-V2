<style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap');

    body {
      margin: 0;
      font-family: 'Montserrat', sans-serif;
      background-color: #F0F3F5;
      margin: 0;
      padding: 0;
    }
    #clear-signature{
        color:var(--sc-color-secondary);
        margin:10px 10px 10px 0px;
        background:none;
    }

    #save-signature{
        color:var(--sc-color-secondary);
        margin:10px 10px 10px 0px;
        background:none;
    }
    #clear-signature:hover, #save-signature:hover {
            color: var(--sc-color-secondary-hover);
        }
    .signature-title{
        margin-bottom:10px;
    }

    .signature-success-msg{
        background-color: #e6ffe6;
        color: #142515;
        padding: 10px;
    }
    .add-dependent-fields-required{
        color: rgb(255 104 104);
        margin-left: 5px;
        font-size: medium;
    }
    #signatureCanvas {
        border: 1px solid #a9a9a9;
        border-radius: 2px;
        background-color: white;
        width: 100%;     
        height: 100%;    
        max-width: 700px; 
        /* aspect-ratio: 2 / 1;  */
        margin-bottom: 10px;
    }

/* responsiveness */
/* @media (max-width: 1024px) {
  .jSignature{
    width: 556px !important;
  }
} */
@media (max-width: 1024px) {
  #signatureCanvas {
    width: 100% !important; /* Set canvas width to 100% of parent div */
  }
}
</style>

<form>
    <h3 class="signature-title" style="color:#3d3d45;">Signature<small class="add-dependent-fields-required">*</small></h3>
    <p id="signature-save-msg" style="color: gray; margin-top: 5px; margin-bottom:5px;">
        (Save your signature to complete this step.)
    </p>
    <canvas id="signatureCanvas" class="signature-pad" width="400" height="175" style="border: 1px solid #a9a9a9; border-radius: 2px; background-color: white; color:var(--sc-color-secondary); margin-bottom: 10px;"></canvas>
    <button id="clear-signature">Clear</button>
    <button id="save-signature" data-action="save-signature-event" type="submit" class="save-signature">Save Signature</button>
    <img id="signature-image" src="" style="display:none; border:1px solid #a9a9a9;" />
    <div class="signature-success-msg-div"></div>
    <button id="sign-again" style="display:none; color:var(--sc-color-secondary); background:none; margin: 10px 0; padding-left: 10px;">Clear Signature</button>
</form>

<script>
    const canvas = document.getElementById('signatureCanvas');
    const ctx = canvas.getContext('2d');
    const clearButton = document.getElementById('clear-signature');
    const saveButton = document.getElementById('save-Signature');

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    // Set drawing styles
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'black';
    ctx.lineCap = 'round';

    canvas.addEventListener('mousedown', (e) => {
        isDrawing = true;
        [lastX, lastY] = [e.offsetX, e.offsetY];
    });

    canvas.addEventListener('mousemove', (e) => {
        if (!isDrawing) return;
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
        [lastX, lastY] = [e.offsetX, e.offsetY];
    });

    canvas.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('mouseout', () => isDrawing = false); // Stop drawing if mouse leaves canvas

    clearButton.addEventListener('click', () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    function resizeCanvas() {
        const canvas = document.getElementById("signatureCanvas");
        const parentWidth = canvas.parentElement.offsetWidth;

        // Set the display size
        canvas.style.width = parentWidth + "px";

        // Update actual drawing buffer to match display
        canvas.width = parentWidth;
        canvas.height = 175; // keeps ~2:1 aspect
    }

    // Run once on load
    resizeCanvas();

    // Re-run when window resizes
    window.addEventListener("resize", resizeCanvas);

</script>