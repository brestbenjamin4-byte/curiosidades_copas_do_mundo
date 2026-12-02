type ModalInfo = [string, string];

const details: Record<string, ModalInfo> = {
  brasil: [
    "Brasil: o maior campeão",
    "A seleção brasileira conquistou cinco títulos: 1958, 1962, 1970, 1994 e 2002. Também é a única seleção que participou de todas as 23 edições, incluindo 2026."
  ],
  mbappe: [
    "Kylian Mbappé: maior artilheiro",
    "Mbappé marcou 22 gols em Copas do Mundo. Com os 10 gols de 2026, superou o antigo recorde de 16 gols de Miroslav Klose."
  ],
  fontaine: [
    "Recorde de gols em uma edição",
    "Just Fontaine marcou 13 gols pela França na Copa de 1958. Esse é o recorde de gols de um jogador em uma única edição."
  ],
  messi: [
    "Mais partidas disputadas",
    "Lionel Messi disputou 34 partidas e marcou 21 gols pela Argentina em Copas do Mundo, entre 2006 e 2026."
  ],
  pele: [
    "Pelé: jovem goleador",
    "Pelé marcou seu primeiro gol em Copas contra o País de Gales, em 1958, aos 17 anos. É o jogador mais jovem a marcar no torneio masculino."
  ],
  gol: [
    "Gol mais rápido",
    "Hakan Şükür marcou aos 11 segundos no jogo entre Türkiye e Coreia do Sul, em 2002."
  ],
  cartao: [
    "Expulsão mais rápida",
    "José Batista, do Uruguai, foi expulso aos 56 segundos contra a Escócia, em 1986."
  ],
  jules: [
    "A Taça Jules Rimet",
    "O Brasil ficou com a taça original após conquistar o tricampeonato em 1970. O troféu foi roubado em 1983 e nunca foi recuperado."
  ],
  curiosidades: [
    "Curiosidades da Copa",
    "A Copa de 2026 foi a primeira com 48 seleções e três países-sede: Canadá, México e Estados Unidos. A Espanha venceu a Argentina na final."
  ],
  estatisticas: [
    "Números do torneio",
    "A Copa do Mundo masculina começou em 1930. O Brasil tem cinco títulos e Kylian Mbappé é o maior artilheiro, com 22 gols."
  ],
  "1950": [
    "Maracanazo — 1950",
    "O Uruguai venceu o Brasil por 2 a 1 no Maracanã e conquistou o título."
  ],
  "1958": [
    "Suécia — 1958",
    "O Brasil venceu a Suécia por 5 a 2 na final e conquistou sua primeira Copa. Pelé tinha 17 anos."
  ],
  "1970": [
    "México — 1970",
    "O Brasil venceu a Itália por 4 a 1 na final e conquistou o tricampeonato."
  ],
  "2002": [
    "Coreia do Sul e Japão — 2002",
    "O Brasil venceu a Alemanha por 2 a 0 na final, com dois gols de Ronaldo."
  ],
  "2026": [
    "Espanha campeã — 2026",
    "A Espanha venceu a Argentina por 1 a 0 após a prorrogação e conquistou seu segundo título mundial."
  ]
};

function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Elemento não encontrado: ${selector}`);
  }

  return element;
}

const modal = getElement<HTMLDialogElement>("#info-modal");
const modalTitle = getElement<HTMLElement>("#modal-title");
const modalText = getElement<HTMLElement>("#modal-text");

function openModal(key: string): void {
  const info = details[key] ?? [
    "Copa do Mundo",
    "Explore os fatos e momentos que marcaram a história do futebol."
  ];

  modalTitle.textContent = info[0];
  modalText.textContent = info[1];
  modal.showModal();
}

document.querySelectorAll<HTMLElement>("[data-modal]").forEach((item) => {
  item.addEventListener("click", () => {
    const key = item.dataset.modal;

    if (key) {
      openModal(key);
    }
  });
});

getElement<HTMLButtonElement>(".modal-close").addEventListener("click", () => {
  modal.close();
});

getElement<HTMLButtonElement>(".modal-ok").addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

document.querySelectorAll<HTMLAnchorElement>(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".main-nav a").forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

document.querySelectorAll<HTMLButtonElement>(".quiz-options button").forEach((button) => {
  button.addEventListener("click", () => {
    const feedback = getElement<HTMLElement>("#quiz-feedback");

    document.querySelectorAll<HTMLButtonElement>(".quiz-options button").forEach((item) => {
      item.disabled = true;
    });

    if (button.dataset.answer === "Brasil") {
      feedback.textContent = "✓ Isso mesmo! O Brasil tem cinco títulos mundiais.";
      feedback.style.color = "#0b572c";
    } else {
      feedback.textContent = "Ainda não! A resposta correta é Brasil, com cinco títulos.";
      feedback.style.color = "#a23a2a";
    }
  });
});

const contactForm = getElement<HTMLFormElement>("#contact-form");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const feedback = getElement<HTMLElement>("#form-feedback");
  const submitButton = getElement<HTMLButtonElement>(
    "#contact-form button[type=submit]"
  );
  const formData = new FormData(contactForm);

  submitButton.disabled = true;
  feedback.textContent = "Enviando...";

  try {
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(formData.get("name")),
        email: String(formData.get("email")),
        message: String(formData.get("message"))
      })
    });

    const result = (await response.json()) as {
      message?: string;
      error?: string;
    };

    if (!response.ok) {
      throw new Error(result.error ?? "Não foi possível enviar a mensagem.");
    }

    feedback.textContent = result.message ?? "Mensagem recebida. Obrigado!";
    feedback.style.color = "#0b572c";
    contactForm.reset();
  } catch (error) {
    feedback.textContent =
      error instanceof Error ? error.message : "Erro de conexão com o servidor.";
    feedback.style.color = "#a23a2a";
  }

  submitButton.disabled = false;
});

async function loadServerData(): Promise<void> {
  const visitCount = getElement<HTMLElement>("#visit-count");

  try {
    const healthResponse = await fetch("/api/health");
    const visitsResponse = await fetch("/api/visit", { method: "POST" });

    if (!healthResponse.ok || !visitsResponse.ok) {
      throw new Error("Não foi possível carregar os dados do servidor.");
    }

    const health = (await healthResponse.json()) as { status: string };
    const visits = (await visitsResponse.json()) as { total: number };

    visitCount.textContent = `Visitantes registrados: ${visits.total}`;
    visitCount.title =
      health.status === "online" ? "Servidor conectado" : "Servidor indisponível";
  } catch {
    visitCount.textContent = "Não foi possível conectar ao servidor.";
  }
}

getElement<HTMLElement>("#year").textContent = String(new Date().getFullYear());
loadServerData();
