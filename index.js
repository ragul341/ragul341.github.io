document.querySelector("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.querySelector("#name").value.trim().value.toLowerCase();
  const password = document.querySelector("#password").value;

  if (name === "thango" && password === "1708") {
    window.location.href = "index2.html";
  } else {
    alert("Wrong name or password !");
  }
});
