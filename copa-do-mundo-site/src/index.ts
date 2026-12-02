import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

type VisitData = { total: number };
type Message = {
  id: number;
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

const projectFolder = path.dirname(fileURLToPath(import.meta.url));
const dataFolder = path.join(projectFolder, "data");
const visitsFile = path.join(dataFolder, "visits.json");
const messagesFile = path.join(dataFolder, "messages.json");
const port = Number(process.env.PORT ?? 3000);
const indexFile = Bun.file(path.join(projectFolder, "src", "index.html"));
const stylesFile = Bun.file(path.join(projectFolder, "src", "styles.css"));

const frontendBuild = await Bun.build({
  entrypoints: [path.join(projectFolder, "src", "app.ts")],
  target: "browser"
});

if (!frontendBuild.success) {
  for (const log of frontendBuild.logs) {
    console.error(log);
  }
  throw new Error("Não foi possível compilar o TypeScript do site.");
}

const frontendFile = frontendBuild.outputs.find((file) =>
  file.path.endsWith(".js")
);

if (!frontendFile) {
  throw new Error("O Bun não gerou o código do site.");
}

const frontendCode = await frontendFile.text();

fs.mkdirSync(dataFolder, { recursive: true });

if (!fs.existsSync(visitsFile)) {
  fs.writeFileSync(visitsFile, JSON.stringify({ total: 0 }, null, 2));
}

if (!fs.existsSync(messagesFile)) {
  fs.writeFileSync(messagesFile, JSON.stringify([], null, 2));
}

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

function writeJson(file: string, value: unknown): void {
  fs.writeFileSync(file, JSON.stringify(value, null, 2));
}

const overview = {
  champion: { country: "Brasil", titles: 5, years: [1958, 1962, 1970, 1994, 2002] },
  topScorer: { name: "Kylian Mbappé", country: "França", goals: 22 },
  records: [
    {
      id: "artilheiro",
      title: "Mais gols em uma edição",
      value: "13",
      detail:
        "Just Fontaine marcou 13 gols pela França na Copa do Mundo de 1958, na Suécia. É o recorde de gols de um jogador em uma única edição."
    },
    {
      id: "jogos",
      title: "Mais partidas disputadas",
      value: "34",
      detail:
        "Lionel Messi disputou 34 partidas pela Argentina entre 2006 e 2026."
    },
    {
      id: "jovem",
      title: "Jogador mais jovem a marcar",
      value: "17 anos",
      detail:
        "Pelé marcou contra o País de Gales em 1958, com 17 anos, tornando-se o mais jovem a marcar em uma partida de Copa do Mundo."
    },
    {
      id: "gols",
      title: "Seleção com mais gols",
      value: " mais de 230",
      detail:
        "O Brasil é historicamente uma das seleções mais goleadoras da competição. O total exato varia conforme a atualização do recorte estatístico."
    }
  ],
  events: [
    {
      year: "1950",
      title: "Maracanazo",
      description:
        "O Uruguai venceu o Brasil por 2 a 1 no Maracanã e conquistou o título diante de um público histórico."
    },
    {
      year: "1958",
      title: "Primeiro título do Brasil",
      description:
        "Com Pelé em destaque, o Brasil conquistou sua primeira Copa do Mundo na Suécia."
    },
    {
      year: "1970",
      title: "A campanha do tricampeonato",
      description:
        "A seleção brasileira venceu a Itália na final do México e ficou definitivamente com a Taça Jules Rimet."
    },
    {
      year: "1986",
      title: "A Copa de Maradona",
      description:
        "Diego Maradona liderou a Argentina ao título no México, em uma edição marcada por atuações históricas."
    },
    {
      year: "2002",
      title: "O pentacampeonato",
      description:
        "O Brasil venceu a Alemanha por 2 a 0 na final e conquistou seu quinto título mundial."
    },
    {
      year: "2022",
      title: "Argentina campeã no Catar",
      description:
        "A Argentina venceu a França nos pênaltis após empate por 3 a 3 em uma final memorável."
    },
    {
      year: "2026",
      title: "Espanha campeã",
      description:
        "A Espanha venceu a Argentina por 1 a 0 após a prorrogação e conquistou seu segundo título."
    }
  ],
  timeline: [
    { year: 1930, country: "Uruguai", flag: "🇺🇾", note: "Primeira edição e primeiro campeão." },
    { year: 1934, country: "Itália", flag: "🇮🇹", note: "A Itália conquistou seu primeiro título." },
    { year: 1970, country: "Brasil", flag: "🇧🇷", note: "O Brasil venceu sua terceira Copa." },
    { year: 1982, country: "Itália", flag: "🇮🇹", note: "A Itália conquistou o tricampeonato." },
    { year: 1994, country: "Brasil", flag: "🇧🇷", note: "O Brasil venceu a Itália nos pênaltis." },
    { year: 2006, country: "Itália", flag: "🇮🇹", note: "A Itália conquistou o tetracampeonato." },
    { year: 2022, country: "Argentina", flag: "🇦🇷", note: "A Argentina conquistou seu terceiro título." },
    { year: 2026, country: "Espanha", flag: "🇪🇸", note: "A Espanha conquistou seu segundo título." }
  ],
  curiosities: [
    {
      icon: "⏱️",
      title: "Gol mais rápido",
      description:
        "Hakan Şükür marcou aos 11 segundos por Türkiye contra a Coreia do Sul, em 2002."
    },
    {
      icon: "🟥",
      title: "Cartão vermelho mais rápido",
      description:
        "José Batista foi expulso aos 56 segundos em 1986, no jogo entre Uruguai e Escócia."
    },
    {
      icon: "🏆",
      title: "Taça Jules Rimet",
      description:
        "O Brasil ficou em definitivo com a taça original após conquistar o tricampeonato em 1970."
    },
    {
      icon: "🌍",
      title: "Copa em três países",
      description:
        "Em 2026, Canadá, México e Estados Unidos sediaram a primeira Copa com 48 seleções. A Espanha foi campeã."
    }
  ],
  editions: [
    { year: 1930, host: "Uruguai", champion: "Uruguai", teams: 13 },
    { year: 1950, host: "Brasil", champion: "Uruguai", teams: 13 },
    { year: 1958, host: "Suécia", champion: "Brasil", teams: 16 },
    { year: 1970, host: "México", champion: "Brasil", teams: 16 },
    { year: 1994, host: "Estados Unidos", champion: "Brasil", teams: 24 },
    { year: 2002, host: "Coreia do Sul e Japão", champion: "Brasil", teams: 32 },
    { year: 2022, host: "Catar", champion: "Argentina", teams: 32 },
    { year: 2026, host: "Canadá, México e Estados Unidos", champion: "Espanha", teams: 48 }
  ]
};

const srv = Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/app.js") {
      return new Response(frontendCode, {
        headers: { "Content-Type": "application/javascript; charset=utf-8" }
      });
    }

    if (url.pathname === "/styles.css") {
      return new Response(stylesFile);
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      return Response.json({ status: "online" });
    }

    if (url.pathname === "/api/overview" && request.method === "GET") {
      return Response.json(overview);
    }

    if (url.pathname === "/api/visits" && request.method === "GET") {
      return Response.json(readJson<VisitData>(visitsFile));
    }

    if (url.pathname === "/api/visit" && request.method === "POST") {
      const visits = readJson<VisitData>(visitsFile);
      visits.total += 1;
      writeJson(visitsFile, visits);
      return Response.json(visits);
    }

    if (url.pathname === "/api/messages" && request.method === "POST") {
      let body: Partial<Message>;

      try {
        body = (await request.json()) as Partial<Message>;
      } catch {
        return Response.json(
          { error: "O conteúdo enviado não é um JSON válido." },
          { status: 400 }
        );
      }

      if (
        typeof body.name !== "string" ||
        typeof body.email !== "string" ||
        typeof body.message !== "string" ||
        body.message.trim().length < 5
      ) {
        return Response.json(
          { error: "Preencha nome, e-mail e uma mensagem válida." },
          { status: 400 }
        );
      }

      const messages = readJson<Message[]>(messagesFile);
      messages.push({
        id: Date.now(),
        name: body.name.trim().slice(0, 80),
        email: body.email.trim().slice(0, 120),
        message: body.message.trim().slice(0, 2000),
        createdAt: new Date().toISOString()
      });

      writeJson(messagesFile, messages);
      return Response.json(
        { message: "Mensagem recebida. Obrigado!" },
        { status: 201 }
      );
    }

    if (url.pathname === "/") {
      return new Response(indexFile);
    }

    return new Response(indexFile);
  }
});

console.log(`Site no ar: ${srv.url}`);
