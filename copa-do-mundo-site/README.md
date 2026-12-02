# Curiosidades da Copa do Mundo

Site responsivo sobre a história da Copa, com frontend e servidor em TypeScript com Bun.

## O que funciona
- Navegação pelas seções da página.
- Cartões de recordes e curiosidades com janelas de detalhes.
- Quiz com correção automática.
- Formulário de contato integrado à API; mensagens ficam salvas em `data/messages.json`.
- Contador de visitas salvo em `data/visits.json`.
- Endpoints para verificar o servidor e consultar os dados do site.

## Executar no computador
1. Instale Bun.
2. Extraia o ZIP e abra a pasta do projeto no terminal.
3. Execute `bun install`.
4. Execute `bun run dev` para desenvolvimento ou `bun run start` para iniciar normalmente. O servidor compila o TypeScript do navegador em memória.
5. Acesse `http://localhost:3000`.

## API
- `GET /api/health` — status do servidor.
- `GET /api/overview` — resumo da Copa.
- `POST /api/visit` — registra uma visita.
- `GET /api/visits` — total de visitas.
- `POST /api/messages` — salva uma mensagem (`name`, `email`, `message`).

## Publicar na internet
O projeto está preparado para hospedagem compatível com Bun (por exemplo, Railway):
1. Envie a pasta do projeto para um repositório Git.
2. Crie um serviço web compatível com Bun e conecte o repositório.
3. Configure o comando de instalação como `bun install` e o comando de inicialização como `bun run start`.
4. A plataforma deve fornecer a variável `PORT` automaticamente.
5. Para manter mensagens e visitas após reinicializações/novos deploys, configure um disco persistente ou substitua os arquivos JSON por um banco de dados gerenciado.

**Importante:** o projeto foi gerado aqui, mas ainda não está publicado em um domínio público. Para ficar acessível na internet, é necessário fazer o deploy em uma hospedagem.
