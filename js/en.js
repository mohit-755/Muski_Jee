document.addEventListener("DOMContentLoaded", function () {
  const yesButton = document.getElementById("yesButton");
  const noButton = document.getElementById("noButton");
  const questiontxt = document.getElementById("questiontxt");

  const responseMessage = document.getElementById("responseMessage");

  const questions = [
    "Are you sure?",
    "Are you really sure??",
    "Are you really really sure???",
    "Think again?",
    "Don't believe in second chances?",
    "I'll be sad 😢",
    "I'll be more sad 😢",
    "I'll be very sad 😢",
    "I'll be very very sad 😢",
    "Maybe we can talk about it?",
    "Not even for Rusmalayi?",
    "I am not going to ask again! 😡",
    "Ok now this is hurting my feelings! 😭",
    "You are now just being mean! 😭",
    "Why are you doing this to me? 😭",
    "Please give me a chance! 🙏",
    "I am begging you to stop! 🙏",
    "I'll be Sad na :(",
    "Man Jao Na Pilij",
  ];

  let questionIndex = 0;

  yesButton.addEventListener("click", function () {
    responseMessage.innerText = "Yepppie, I Love youuuuu ❤️";
    noButton.style.display = "none";
  });

  noButton.addEventListener("click", function () {
    questiontxt.innerText = questions[questionIndex];
    questionIndex = (questionIndex + 1) % questions.length;
  });
});
