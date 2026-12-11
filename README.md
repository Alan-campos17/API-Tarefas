# API-Tarefas
unzip api-tarefas.zip && cp -r api-tarefas/. . && rm -rf api-tarefas api-tarefas.zip
git add -A && git commit -m "API de tarefas" && git push
docker compose up -d
cp .env.example .env
npm install && npm test
npm run dev