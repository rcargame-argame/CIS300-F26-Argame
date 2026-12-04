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

const sampleVotes = {
  debate_1: { yes: 10, no: 10 },
  debate_2: { yes: 17, no: 33 },
  debate_3: { yes: 11, no: 9 },
  debate_4: { yes: 12, no: 13 },
  debate_5: { yes: 7, no: 18 },
  debate_6: { yes: 14, no: 11 },
};

async function getVotes(pollId) {
  const mine = localStorage.getItem(pollId);
  const sample = sampleVotes[pollId] || { yes: 0, no: 0 };
  return {
    yes: sample.yes + (mine === "yes" ? 1 : 0),
    no: sample.no + (mine === "no" ? 1 : 0),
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
