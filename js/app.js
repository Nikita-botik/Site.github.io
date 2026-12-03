const headerMenu = document.querySelector('.headerCollectorItems');
const menuButton = document.querySelector('.headerCollectorTexturesFlexBox');
const menuButtonTextures = document.querySelectorAll(".headerCollectorTexture");
const reviewsContainer = document.querySelector('.reviewsContainer');
let reviewNumber = 0;
menuButton.addEventListener('click', () => {
  headerMenu.classList.toggle('open');

  menuButtonTextures.forEach(item => {
    item.classList.toggle('anim');
  });
});
document.addEventListener('click', (event) => {
  if(!headerMenu.contains(event.target) && !menuButton.contains(event.target)){
    headerMenu.classList.remove('open');
  }
})
setInterval(()=>{
  if (reviewsContainer.children.length < 4) return;
  const firstCard = reviewsContainer.firstElementChild;
  const distance = firstCard.offsetHeight + 12;

  reviewsContainer.style.transition = "transform 0.7s ease-in-out";
  reviewsContainer.style.transform = `translateY(-${distance}px)`;

  setTimeout(() => {
    reviewsContainer.style.transition = "none";

    reviewsContainer.appendChild(firstCard);

    reviewsContainer.style.transform = "translateY(0)";
  }, 700);

}, 10000);
const file = await fetch("./reviews.json");
const data = await file.json();
let HTMLResponse = {};
async function createCards(){
  for (const review of data.reviews) {
    if(review.rating>=4) {
      HTMLResponse[review.position] = await createReviewWindow(review.rating, review.user.name, review.user.thumbnail, review.snippet ?? "", review.position);
    }
  }
}
await createCards();
reviewNumber = Number(Object.keys(HTMLResponse)[0]);

function createReviewWindow(reviewRating, reviewAuthor, reviewAuthorImage, reviewText, posReview) {
  const BackForBestResponse = document.createElement("div");
  BackForBestResponse.classList.add("backForBestResponse");
  BackForBestResponse.dataset.id = posReview;
  reviewsContainer.appendChild(BackForBestResponse);
  const ResponseTitle = document.createElement("h3");
  ResponseTitle.classList.add("responseTitle");
  ResponseTitle.innerText = reviewAuthor;
  BackForBestResponse.appendChild(ResponseTitle);
  const ResponseTextAndRating = document.createElement("div");
  ResponseTextAndRating.classList.add("responseTextAndRating");
  BackForBestResponse.appendChild(ResponseTextAndRating);
  const ResponseRating = document.createElement("div");
  ResponseRating.classList.add("responseRating");
  ResponseTextAndRating.appendChild(ResponseRating);
  const StarContainer = document.createElement("div");
  ResponseRating.appendChild(StarContainer);
  const Stars = document.createElement("span");
  Stars.classList.add("filled");
  Stars.innerText = "★".repeat(reviewRating);
  const EmptyStars = document.createElement("span");
  EmptyStars.classList.add("empty");
  EmptyStars.innerText = "☆".repeat(5 - reviewRating)
  const Rating = document.createElement("span");
  Rating.innerText = reviewRating + "/5";
  StarContainer.appendChild(Stars);
  StarContainer.appendChild(EmptyStars);
  StarContainer.appendChild(Rating);
  const ResponseText = document.createElement("p");
  ResponseText.classList.add("responseText");
  ResponseText.innerText = reviewText;
  ResponseTextAndRating.appendChild(ResponseText);
  ResponseTitle.style.setProperty("--avatar", `url("${reviewAuthorImage}")`);
  return BackForBestResponse;
}
