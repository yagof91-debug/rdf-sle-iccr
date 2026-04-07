# 📑 Guia de Distribuição Gratuita - RDF - SLE_ICCR

Siga estes passos para colocar o app no ar e gerar o arquivo de instalação (APK) sem custos.

## 1. Publicar no Vercel (Grátis com HTTPS)
Como você tem GitHub, o processo é automático:
1. Crie um repositório no seu GitHub (ex: `rdf-sle-iccr`).
2. Suba os arquivos da pasta `app` para este repositório.
3. Acesse [vercel.com](https://vercel.com) e conecte com seu GitHub.
4. Importe o projeto. O Vercel vai te dar um link como `https://rdf-sle-iccr.vercel.app`.

## 2. Gerar o Instalador (APK) via Bubblewrap
Agora que você tem o link HTTPS, pode gerar o "app" de verdade para Android:
1. No seu computador (Windows), instale o Node.js se não tiver.
2. Rode no terminal: `npm install -g @bubblewrap/cli`
3. Crie uma nova pasta e rode: `bubblewrap init --manifest=https://seu-link-do-vercel.com/manifest.webmanifest`
4. Quando ele perguntar sobre a "Signing Key", escolha criar uma nova.
5. Rode `bubblewrap build` para gerar o arquivo **.apk**.

## 3. Instalação na Equipe
1. Envie o arquivo `.apk` gerado pelo WhatsApp ou E-mail para os funcionários.
2. Eles precisarão clicar no arquivo e permitir a "Instalação de Fontes Desconhecidas" (isso é padrão para apps fora da Play Store).
3. O ícone da **SLE_ICCR** aparecerá no menu de aplicativos deles!

---
*Foco em produção. Custo zero de manutenção.*
