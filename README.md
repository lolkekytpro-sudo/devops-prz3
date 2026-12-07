# Практика 3. GitHub Actions: self-hosted runner, Docker Compose, секреты, артефакты, тесты

Выполнил: Бурыкин Владислав Владимирович, БСБО-22-25

## 1. Self-hosted runner (Linux)

Settings → Actions → Runners → New self-hosted runner → Linux x64, затем на сервере
(команды и токен берутся с этой страницы):

```bash
mkdir actions-runner && cd actions-runner
curl -o actions-runner-linux-x64.tar.gz -L <ссылка со страницы GitHub>
tar xzf actions-runner-linux-x64.tar.gz
./config.sh --url https://github.com/<user>/<repo> --token <TOKEN>
sudo usermod -aG docker $USER
sudo ./svc.sh install
sudo ./svc.sh start
```

Runner в статусе **Idle/Online** в Settings → Actions → Runners.

## 2. Секреты

Settings → Secrets and variables → Actions → New repository secret:

| Secret | Значение |
|---|---|
| DB_USER | app |
| DB_PASSWORD | свой пароль |
| DB_NAME | appdb |
| APP_PORT | 8080 |

## 3. Запуск

Push в `main` или Actions → Full Stack Application Deployment Test → Run workflow.

Workflow `.github/workflows/deploy.yml`:
- `runs-on: self-hosted`;
- создаёт `.env` из секретов;
- `docker-compose up -d` (или `docker compose`), проверяет, что все контейнеры running;
- тест приложения и БД: `/health`, главная страница, `/api/items`;
- сравнивает количество и содержимое записей в БД (`psql`) и в веб-API;
- сохраняет артефакты: `env.masked`, `test-report.md`, `api-items.json`, логи и состояние Docker.
