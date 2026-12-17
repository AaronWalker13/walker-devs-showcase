(() => {
  const questions = [
    {
      title: "What should visitors be able to do?",
      options: [
        ["Find my services and contact me", "simple"],
        ["Read articles or browse a growing directory", "publish"],
        ["Get a custom estimate or use a specialized tool", "tool"],
        ["I’m still figuring that out", "unsure"]
      ]
    },
    {
      title: "Who will make changes after launch?",
      options: [
        ["My team or I will edit pages ourselves", "edit"],
        ["I’d like a developer to handle changes", "managed"],
        ["We’ll share the work", "share"],
        ["I’m not sure yet", "unsure"]
      ]
    },
    {
      title: "How often will your content change?",
      options: [
        ["Every week or more", "often"],
        ["About once a month", "monthly"],
        ["A few times a year or less", "rare"],
        ["Too early to tell", "unsure"]
      ]
    },
    {
      title: "Which matters most for the first version?",
      options: [
        ["Launch quickly using a ready-made layout", "template"],
        ["Get a design built around my brand", "design"],
        ["Connect to a custom business system", "integration"],
        ["Keep things simple and flexible", "flexible"]
      ]
    }
  ];

  function recommend([goal, editor, frequency, priority]) {
    const custom = goal === "tool" || priority === "integration" || priority === "design";
    const publishing = editor === "edit" || editor === "share" || goal === "publish" ||
      frequency === "often" || (frequency === "monthly" && editor !== "managed");
    const customReason = goal === "tool" ? "your specialized tool" :
      priority === "integration" ? "your business integration" : "your brand’s layout";
    const editorReason = editor === "edit" || editor === "share" ? "make your own edits" :
      goal === "publish" ? "organize a growing collection of content" : "publish regular updates";

    if (custom && publishing) {
      return ["WordPress with custom code",
        "I’d use the WordPress dashboard so you can " + editorReason +
        ". Then I’d build " + customReason + " in code. That part will need testing when the site changes."];
    }
    if (custom) {
      return ["Custom code",
        "I’d build around " + customReason + " so we can control exactly how it works. " +
        (priority === "template" ? "To launch sooner, we could start with a simple layout and focus on the tool first." :
          "The tradeoff is that future changes may need developer time unless we add editing tools.")];
    }
    if (publishing || priority === "template") {
      return ["WordPress",
        (publishing ? "A dashboard makes it easier to " + editorReason + "." :
          "A ready-made theme gives you a head start on launch.") +
        " I’d start with a lightweight theme and only the plugins you need. Plan for updates and backups after launch."];
    }
    if (goal === "unsure" && editor === "unsure" && frequency === "unsure") {
      return ["Start with a simple prototype",
        "I’d sketch one page and decide what visitors should do first. If you’ll edit it regularly, I’d lean toward WordPress. For a small, rarely changed site, I’d lean toward custom code."];
    }
    return ["A lightweight custom site",
      (editor === "managed" ? "You’d prefer a developer to handle changes." :
        frequency === "rare" ? "Your content won’t change often." : "Your main goal is to help people find your services and get in touch.") +
      " I’d start with simple, fast pages and skip the plugin upkeep. If you want to edit pages yourself later, we can add an editor."];
  }

  const panel = document.querySelector(".quiz-panel");
  const title = document.querySelector("#quiz-title");
  const step = document.querySelector("#quiz-step");
  const content = document.querySelector("#quiz-content");
  const back = document.querySelector("#quiz-back");
  const reset = document.querySelector("#quiz-reset");
  const trail = document.querySelector(".quiz-trail");
  const answers = [];
  let index = 0;

  function render(moveFocus = true) {
    const question = questions[index];
    panel.hidden = false;
    content.replaceChildren();
    back.hidden = index === 0;
    reset.hidden = index < 2;
    step.textContent = question ? `Question ${index + 1} of ${questions.length}` : "My recommendation";
    trail.style.setProperty("--remaining", 100 - index * 100 / questions.length);
    trail.querySelectorAll("circle").forEach((dot, i) => dot.classList.toggle("reached", i <= index));
    if (question) {
      title.textContent = question.title;
      for (const [label, value] of question.options) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        if (answers[index] === value) {
          button.className = "previous-choice";
          button.setAttribute("aria-label", label + ", previously selected");
        }
        button.addEventListener("click", () => {
          answers[index++] = value;
          render();
        });
        content.append(button);
      }
    } else {
      const [result, explanation] = recommend(answers);
      title.textContent = result;
      const reason = document.createElement("p");
      reason.textContent = explanation;
      const link = document.createElement("a");
      link.className = "button button--primary";
      link.href = "start-a-project.html#contact";
      link.textContent = "Discuss my project";
      content.append(reason, link);
    }
    if (moveFocus) {
      title.focus({ preventScroll: true });
      const bounds = panel.getBoundingClientRect();
      if (bounds.top < 84 || bounds.bottom > window.innerHeight) {
        panel.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
  }
  back.addEventListener("click", () => {
    index--;
    render();
  });
  reset.addEventListener("click", () => {
    answers.length = 0;
    index = 0;
    render();
  });
  render(false);
})();
