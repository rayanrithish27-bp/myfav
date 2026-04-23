const messages = [
  { text: "Hii Bharathi Priya", sender: "me" },
  { text: "Hii", sender: "her" },
  { text: "Saaptiya", sender: "me" },
  { text: "Saapten nee saaptacha", sender: "her" },
  { text: "Saapten, Romba neram aprm online vanthrukinga 😂 Inaiki oru naal full appointment kudunga", sender: "me" },
  { text: "Aiii Aii", sender: "her" },
  { text: "Aduchenna 😂", sender: "her" },
  { text: "Neenga Epo online varuvinga unga kooda time spend pannalaam nu wait pannitu iruken", sender: "me" },
  { text: "Ayooda", sender: "her" },
  { text: "Vaanga oru fudge milo kudichitu varuvom enna solra 😂", sender: "me" },
  { text: "Ayooda ipo epd kudika mudiyum 😂", sender: "her" },
  { text: "Neenga Hmm nu matum sollunga naa veetuku vanthu kootitu poren", sender: "me" },
  { text: "Iru iru venaam nu solla pora adhaana 😂", sender: "me" },
  { text: "Ama 😂", sender: "her" },
  { text: "Online vanthutinga konjo neram timing extend panni irunga Rithish Health ku nalladhu 😂", sender: "me" },
  { text: "😂", sender: "her" },
  { text: "Unga notification paathathum automatic aa smile vanthrudhu face la you are fav person and fav notification 😌", sender: "me" },
  { text: "Idha sonna namba maata 😂", sender: "me" },
  { text: "Ama 😂", sender: "her" },
  { text: "Nambunga enna yaar epdyo naa nambikai yaa irupen 😌💯", sender: "me" }
];

const chat = document.getElementById("chat");
let index = 0;

function typingIndicator(name) {
  const t = document.createElement("div");
  t.classList.add("typing");
  t.innerText = name + " typing...";
  chat.appendChild(t);
  chat.scrollTop = chat.scrollHeight;
  return t;
}

function showMessage() {
  if (index >= messages.length) return;

  const current = messages[index];

  const typing = typingIndicator(
    current.sender === "her" ? "Bharu" : ""
  );

  setTimeout(() => {
    typing.remove();

    const msg = document.createElement("div");
    msg.classList.add("message", current.sender);
    msg.innerText = current.text;

    if (current.sender === "me") {
      const ticks = document.createElement("span");
      ticks.classList.add("ticks");
      ticks.innerText = " ✓✓";
      msg.appendChild(ticks);

      setTimeout(() => {
        ticks.classList.add("blue");
      }, 1500);
    }

    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;

    index++;

    let delay = Math.random() * 1200 + 800;
    setTimeout(showMessage, delay);

  }, 1200);
}

showMessage();