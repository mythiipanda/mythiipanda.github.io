const vic = document.querySelector<HTMLButtonElement>("#vic")!;
vic.addEventListener("click", () => {
  vic.setAttribute("aria-pressed", String(vic.getAttribute("aria-pressed") !== "true"));
});

const views = document.querySelector<HTMLElement>(".views")!;
const buttons = views.querySelectorAll("button");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const projects = document.querySelector(".projects")!;
views.hidden = false;
buttons.forEach(button => {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    const changeView = () => {
      projects.classList.toggle("list", button.value === "list");
      buttons.forEach(option => option.setAttribute("aria-pressed", String(option === button)));
    };
    if (document.startViewTransition && !reduceMotion.matches) {
      document.startViewTransition(changeView);
    } else {
      changeView();
    }
  });
});

const copy = document.querySelector<HTMLButtonElement>("#copy-email")!;
const address = document.querySelector<HTMLElement>("#address")!;
const feedback = document.querySelector<HTMLElement>(".contact [role=status]")!;
let timer: ReturnType<typeof setTimeout>;
copy.hidden = false;
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(address.innerText);
    feedback.textContent = "Copied";
  } catch {
    window.getSelection()?.selectAllChildren(address);
    feedback.textContent = "Copy the selected address";
  }
  clearTimeout(timer);
  timer = setTimeout(() => { feedback.textContent = ""; }, 1800);
});
