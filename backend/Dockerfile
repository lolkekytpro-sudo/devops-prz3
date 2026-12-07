# ---------- Этап 1: сборка ----------
# Образ с компилятором Go нужен только для сборки и в финальный образ не попадает
FROM golang:1.22-alpine AS builder

WORKDIR /build

# Сначала копируем только файлы зависимостей: пока go.mod/go.sum не меняются,
# слой с go mod download берётся из кэша и модули не скачиваются заново
COPY go.mod go.sum ./
RUN go mod download

# Теперь исходники. Изменение .go-файлов инвалидирует кэш только начиная с этого слоя
COPY . .

# CGO_ENABLED=0 — статический бинарник, ему не нужен glibc, поэтому он
# запускается в distroless/static. -ldflags="-s -w" убирает отладочную
# информацию, чтобы бинарник и образ были меньше
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /out/app ./main.go

# ---------- Этап 2: исполнение ----------
# distroless/static: нет shell и пакетного менеджера — при компрометации процесса
# злоумышленнику нечего запустить. Тег :nonroot — процесс работает
# от пользователя nonroot (uid 65532), а не от root
FROM gcr.io/distroless/static-debian12:nonroot

WORKDIR /app

# Из сборочного этапа переносим только готовый бинарник
COPY --from=builder /out/app /app/app

# Явно фиксируем non-root пользователя
USER nonroot:nonroot

# Документируем порт; публикация делается в docker run -p или в Compose
EXPOSE 8080

# ENTRYPOINT — что запускать; аргументы можно передать через CMD / docker run
ENTRYPOINT ["/app/app"]
