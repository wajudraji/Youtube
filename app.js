let ratingButtons = document.querySelectorAll(".rate");
let submitBtn = document.getElementById("submit");

let ratingCard = document.getElementById("rating-card");
let thankYouCard = document.getElementById("thank-you-card");
let result = document.getElementById("result");

let selectedRating = null;

// When user clicks a number
ratingButtons.forEach(button => {
  button.addEventListener("click", () => {

    // Remove previous selection
    ratingButtons.forEach(btn => btn.classList.remove("selected"));

    // Add new selection
    button.classList.add("selected");

    // Save value
    selectedRating = button.textContent;
  });
});

// When user clicks submit
submitBtn.addEventListener("click", () => {
  if (selectedRating === null) {
    alert("please select a rating!");
    return;
  }

  // Hide first card
  ratingCard.classList .add("hidden")

  // Show second card
  thankYouCard.classList.remove("hidden");

  // Display result
  result.textContent = 'You selected {selectedRating} out of 5';
});