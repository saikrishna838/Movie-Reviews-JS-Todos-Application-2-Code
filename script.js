let movieReviewsContainer = document.getElementById("movieReviewsContainer");



let headingElement = document.createElement("h1");
headingElement.textContent = "Movie Reviews";
headingElement.classList.add("heading-element");
movieReviewsContainer.appendChild(headingElement);




let movieTitle = document.createElement("p");
movieTitle.textContent = "MOVIE TITLE";
movieTitle.classList.add("movieTitle");
movieReviewsContainer.appendChild(movieTitle);

let titleInput = document.createElement("input");
titleInput.id = "titleInput";
titleInput.placeholder = "Enter a movie title";
titleInput.classList.add("titleInput");
movieReviewsContainer.appendChild(titleInput);





let yourReview = document.createElement("p");
yourReview.textContent = "YOUR REVIEW";
yourReview.classList.add("yourReview");
movieReviewsContainer.appendChild(yourReview);

let reviewTextarea = document.createElement("textarea");
reviewTextarea.id = "reviewTextarea";
reviewTextarea.placeholder = "Enter your review";
reviewTextarea.rows = 6;
reviewTextarea.classList.add("reviewTextarea");
movieReviewsContainer.appendChild(reviewTextarea);


let buttonContainer = document.createElement("div");
buttonContainer.classList.add("d-flex", "flex-row", "justify-content-end");
movieReviewsContainer.appendChild(buttonContainer);


let buttonElement = document.createElement("button");
buttonElement.id = "addBtn";
buttonElement.textContent = "Add";
buttonElement.classList.add("button");
buttonContainer.appendChild(buttonElement);



let reviewsContainer = document.createElement("div");
reviewsContainer.id = "reviewsContainer";
movieReviewsContainer.appendChild(reviewsContainer);

buttonElement.onclick = function() {
    let title = titleInput.value.trim();
    let review = reviewTextarea.value.trim();

    if (title === "") {
        alert("Please enter a movie title");
        return;
    }

    let reviewDiv = document.createElement("div");
    reviewDiv.classList.add("bg-light", "p-2", "mb-2", "border");

    let titleElement = document.createElement("h3");
    titleElement.textContent = "Movie Title: " + title;

    let reviewElement = document.createElement("p");
    reviewElement.textContent = "Review: " + review;

    reviewDiv.appendChild(titleElement);
    reviewDiv.appendChild(reviewElement);
    reviewsContainer.appendChild(reviewDiv);

    titleInput.value = "";
    reviewTextarea.value = "";

}