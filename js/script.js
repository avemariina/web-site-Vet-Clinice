document.querySelectorAll(".js-fill-topic").forEach((button) => {
  button.addEventListener("click", () => {
    const topic = button.getAttribute("data-topic");
    const input = document.querySelector("#modalTopic");
    if (input && topic) {
      input.value = topic;
    }
  });
});
