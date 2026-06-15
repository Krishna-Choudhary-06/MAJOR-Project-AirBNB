// Example starter JavaScript for disabling form submissions if there are invalid fields
(function () {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  var forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.prototype.slice.call(forms)
    .forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }

        form.classList.add('was-validated')
      }, false)
    })

    var ratingSlider = document.getElementById('ratingRange');
    var ratingDisplay = document.getElementById('ratingDisplay');
    if (ratingSlider && ratingDisplay) {
      ratingSlider.addEventListener('input', function () {
        ratingDisplay.textContent = ratingSlider.value;
        ratingSlider.setCustomValidity('');
      });
      ratingSlider.addEventListener('invalid', function () {
        if (!ratingSlider.value) {
          ratingSlider.setCustomValidity('Please choose a rating between 1 and 5.');
        }
      });
    }
})()