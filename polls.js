document.querySelectorAll(".home_debates").forEach((form) => {
  const inputs = form.querySelectorAll(".vote_input");
  const pollId = inputs[0].name; // "debate_1", "debate_2", ...

  inputs.forEach((input) => {
    input.value = input.id.endsWith("_yes") ? "yes" : "no";
    input.addEventListener("change", async () => {
      await saveVote(pollId, input.value);
      await showResults(form, pollId);
    });
  });

  showResults(form, pollId);
});

// These two functions are the only ones that touch storage
async function saveVote(pollId, choice) {
  localStorage.setItem(pollId, choice);
}

async function getVotes(pollId) {
  const mine = localStorage.getItem(pollId);
  return {
    yes: mine === "yes" ? 1 : 0,
    no: mine === "no" ? 1 : 0,
    mine,
  };
}

async function showResults(form, pollId) {
  const { yes, no, mine } = await getVotes(pollId);
  const total = yes + no;
  const yesPct = total ? Math.round((yes / total) * 100) : 0;
  const noPct = total ? 100 - yesPct : 0;

  form.querySelector("label.vote_yes").textContent = `Yes: ${yesPct}%`;
  form.querySelector("label.vote_no").textContent = `No: ${noPct}%`;

  if (mine) form.querySelector(`.vote_input[value="${mine}"]`).checked = true;
}
