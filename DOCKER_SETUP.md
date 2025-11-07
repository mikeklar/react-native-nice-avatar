# Docker Setup - React Native Nice Avatar

## Overview

Docker provides a consistent development environment with compatible Node.js (v18 LTS) and all dependencies properly configured. This solves version compatibility issues that may occur with your local Node.js installation.

## Prerequisites

1. **Docker**: Download and install from https://www.docker.com/products/docker-desktop
2. **Docker Compose**: Usually included with Docker Desktop

## Quick Start (3 steps)

### Step 1: Build the Docker Image

```bash
cd /Users/michaelklar/GitHub/Nice\ Avatar/react-native-nice-avatar
docker-compose build
```

This creates a Docker image with:
- Node.js 18 LTS
- All npm dependencies installed
- Expo development tools configured
- All necessary build tools (Python, make, g++, git)

**Time**: First build takes ~5-10 minutes. Subsequent builds are faster.

### Step 2: Start the Development Server

```bash
docker-compose up
```

You'll see output like:
```
nice-avatar-dev | > react-native-nice-avatar-example@0.0.1 start
nice-avatar-dev | > expo start
nice-avatar-dev |
nice-avatar-dev | [14:28:02] Starting project at /app/example
nice-avatar-dev | [14:28:03] Developer tools running on http://localhost:19002
```

### Step 3: Open in Browser or Device

#### Option A: Web Browser (Easiest)
- Open http://localhost:19002 in your browser
- Click "Web" or press "w"
- Your avatars should render in the browser

#### Option B: iOS Simulator
- Press "i" in the terminal
- Requires Xcode installed

#### Option C: Android Emulator
- Press "a" in the terminal
- Requires Android Studio and emulator running

## What You'll See

When the example app loads, you'll see three sections:

1. **Different Sizes** (50px, 120px, 150px, 150px)
   - Four random avatars at different sizes
   - Verify circular shape and scaling

2. **Custom Configuration**
   - One avatar with fixed settings:
     - Head: head01
     - Hair: style01 (red #FF6B6B)
     - Eyes: normal
     - Mouth: normalSmile1
     - Outfit: style01 (gold accent #FFD700)
     - No accessories
   - Verify colors apply correctly

3. **Random Variants**
   - Six random avatars at 80px
   - Check console logs for configuration details

## Troubleshooting

### Container won't build
```bash
# Clean up Docker and try again
docker-compose down
docker system prune -a
docker-compose build --no-cache
```

### Can't connect to http://localhost:19002
- Wait 30 seconds after `docker-compose up` for full startup
- Check that Docker Desktop is running
- Try `docker ps` to see if container is running

### Changes aren't reflected
- Docker volumes are mounted, so code changes auto-sync
- If issues persist, restart the container:
  ```bash
  docker-compose restart
  ```

### Port already in use
If port 19000-19003 are already in use:
```bash
# Edit docker-compose.yml and change the first port number
# E.g., "19000:19000" becomes "19100:19000"
```

### Out of disk space
```bash
docker system prune -a --volumes
```

## Development Workflow

### Making Code Changes

While the container is running:

1. Edit files in your IDE (on your host machine)
2. Changes sync automatically into Docker container
3. Expo hot-reloads automatically
4. View changes in browser/emulator in real-time

### Running TypeScript Check

```bash
docker-compose exec expo-dev npm run typescript
```

### Running Linting

```bash
docker-compose exec expo-dev npm run lint
```

### Stopping the Server

```bash
# Press Ctrl+C in the terminal, or:
docker-compose down
```

## Advanced Usage

### Run a Custom Command

```bash
# Example: Install a new package
docker-compose exec expo-dev npm install some-package

# Example: Run build
docker-compose exec expo-dev npm run prepare
```

### Access Container Shell

```bash
docker-compose exec expo-dev sh
```

Then you can run any command inside the container.

### View Logs

```bash
# Current logs
docker-compose logs -f

# Specific service
docker-compose logs -f expo-dev
```

### Rebuild After Package.json Changes

```bash
docker-compose build --no-cache
docker-compose up
```

## Performance Tips

### Slow Build?
- First build: 5-10 minutes (downloading images and dependencies)
- Subsequent builds: <1 minute (cached layers)
- If still slow, check Docker Desktop memory allocation

### Slow Metro Bundler?
- Increase Docker Desktop memory to 4GB+
- Close other heavy applications

### Hot Reload Not Working?
- Check that volumes are mounted: `docker-compose exec expo-dev ls /app`
- Restart container: `docker-compose restart`

## Next Steps After Testing

When you're ready to commit:

```bash
# Stop the container
docker-compose down

# Commit your changes
cd /Users/michaelklar/GitHub/Nice\ Avatar/react-native-nice-avatar
git add .
git commit -m "feat: implement new avatar component system"

# Push to feature branch
git push origin feature/new-avatar-components
```

## Environment Variables

The Dockerfile sets these automatically:
- `NODE_ENV=development`
- `REACT_NATIVE_PACKAGER_HOSTNAME=localhost`
- `EXPO_USE_STATIC_MEDIA=true`

You can override them:
```bash
docker-compose run -e NODE_ENV=production expo-dev npm run prepare
```

## Cleanup

### Remove Container
```bash
docker-compose down
```

### Remove Image
```bash
docker rmi nice-avatar-dev:latest
```

### Remove All Unused Docker Resources
```bash
docker system prune -a --volumes
```

## Additional Resources

- [Expo CLI Documentation](https://docs.expo.dev/more/expo-cli/)
- [React Native SVG](https://github.com/react-native-svg/react-native-svg)
- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

## Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review Docker logs: `docker-compose logs expo-dev`
3. Consult Docker documentation
4. Check Expo documentation for version-specific issues

---

**Ready to test?** Run:
```bash
docker-compose build && docker-compose up
```

Then press "w" to open the web app!
