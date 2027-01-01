// Both portfolios use their own project catalog. Match course codes with or without spaces.
(() => {
  const courses = document.querySelector("#graduate-coursework");
  const code = text => text.trim().match(/^[A-Z]+\s*\d+[A-Z]?\b/)?.[0].replace(/\s/g, "");

  for (const row of courses.querySelectorAll("li")) {
    const number = row.querySelector("span");
    const course = code(number.textContent);
    const matches = projects.filter(project => course && !project.href && code(project.course) === course);
    if (!matches.length) continue;

    const details = document.createElement("div");
    details.textContent = number.nextSibling.textContent.trim();
    row.replaceChildren(number, details);
    for (const project of matches) {
      const link = document.createElement("a");
      link.href = "#" + project.id;
      link.textContent = project.title;
      link.setAttribute("aria-haspopup", "dialog");
      // Keep the course list in place while retaining shareable case study URLs.
      link.addEventListener("click", event => {
        if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openCase(project, link);
      });
      details.append(link);
    }
  }

  function showCourses() {
    if (location.hash !== "#graduate-coursework") return;
    courses.open = true;
    courses.scrollIntoView({block: "start", behavior: "instant"});
  }
  window.addEventListener("hashchange", showCourses);
  showCourses();
})();
