
# Backend Server

Complete boilar template for backend server


## Docker Command

### Start your server

```
docker compose up -d --build
```

### Check logs:

```
docker compose logs -f
```

## For Changes

### Stop & remove old containers

```
docker compose down
```

### Rebuild with updated code

```
docker compose up -d --build
```