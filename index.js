document.querySelector("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const password = document.querySelector("#password").value;

  if (name.toLowerCase() === "thango" && password === "1708") {
    window.location.href = "index2.html";
  } else {
    alert("Wrong name or password !");
  }
});
