# Docker Quick Reference

## One-Line Commands

### Build and Run
```bash
cd /Users/michaelklar/GitHub/Nice\ Avatar/react-native-nice-avatar
docker-compose build && docker-compose up
```

Then open http://localhost:19002 and press "w" for web.

### Just Run (if already built)
```bash
docker-compose up
```

### Stop
```bash
docker-compose down
```

## Common Workflows

### See Logs
```bash
docker-compose logs -f
```

### Run TypeScript Check
```bash
docker-compose exec expo-dev npm run typescript
```

### Run Linting
```bash
docker-compose exec expo-dev npm run lint
```

### Install New Package
```bash
docker-compose exec expo-dev npm install package-name
```

### Access Container Shell
```bash
docker-compose exec expo-dev sh
```

### Restart Container
```bash
docker-compose restart
```

### Clean Rebuild
```bash
docker-compose down
docker system prune -a
docker-compose build --no-cache
docker-compose up
```

## Ports

- **19000**: Expo DevTools
- **19001**: Metro Bundler
- **19002**: Expo Web (browser)
- **19003**: Tunnel

Open http://localhost:19002 in browser

## File Sync

All changes to your local files automatically sync into the container. No manual refresh needed - just save your file and Expo hot-reloads.

## Running Commands

```bash
# Format: docker-compose exec expo-dev [command]
docker-compose exec expo-dev npm run lint-fix
docker-compose exec expo-dev npm test
docker-compose exec expo-dev npm run prepare
```

## Performance

- First build: 5-10 min
- Subsequent builds: <1 min
- If slow, increase Docker Desktop memory to 4GB+
