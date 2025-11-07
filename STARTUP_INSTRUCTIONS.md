# React Native Nice Avatar - Startup Instructions

## Quick Start

### Using Docker (Recommended)

```bash
cd /path/to/react-native-nice-avatar

# Start the development server
EXPO_HOSTNAME=192.168.1.140 docker-compose up --build
```

Replace `192.168.1.140` with your local machine's IP address (needed for iPhone access).

### Connect with Expo Go

1. **iOS**: Open the Camera app on your iPhone and scan the QR code displayed in the terminal
2. **Android**: Open Expo Go app and scan the QR code displayed in the terminal
3. **Web**: Open browser and navigate to `http://localhost:19000` (within Docker container)

### Connection URL

Once the Metro bundler is running, the app will be available at:
```
exp://192.168.1.140:8081
```

(Replace IP address as needed)

## Without Docker

If you prefer to run locally without Docker:

```bash
cd example
npm install
npm start
```

Then use Expo Go to scan the QR code shown in the terminal.

## Troubleshooting

### Port Already in Use
If port 8081 or 19000 is already in use, either:
- Kill the process using the port
- Modify port mappings in `docker-compose.yml`

### Metro Bundler Stuck
If the Metro bundler seems frozen:
```bash
# Kill all containers
docker-compose down

# Rebuild from scratch
docker-compose up --build
```

### Dependencies Not Updated
If you see version warnings in the console but want to proceed:
- The warnings are informational; the app should still work
- To update dependencies, modify `example/package.json` and run `npm install`

## Environment Variables

Key environment variable:
- `EXPO_HOSTNAME`: Set to your machine's IP address (e.g., `192.168.1.140`) for device testing
  - Can be set in terminal: `export EXPO_HOSTNAME=192.168.1.140`
  - Or passed with docker-compose: `EXPO_HOSTNAME=192.168.1.140 docker-compose up`

## Project Structure

- `/src` - Main avatar library components
  - `/hair` - 33 hair styles
  - `/head` - 8 head variants
  - `/eyes` - 6 eye types
  - `/mouth` - 11 mouth styles
  - `/outfit` - 25 outfit variants
  - `/accessories` - 19 accessories
  - `/constants` - Colors and utilities

- `/example` - Example Expo app for testing
  - `App.tsx` - Main test application
  - `app.json` - Expo configuration

- Configuration files:
  - `babel.config.js` - Babel transpilation config
  - `tsconfig.json` - TypeScript config
  - `Dockerfile` - Docker container setup
  - `docker-compose.yml` - Docker compose configuration
  - `example/metro.config.js` - Metro bundler configuration

## Development Commands

From the project root:

```bash
# Start dev server with Docker
EXPO_HOSTNAME=192.168.1.140 docker-compose up --build

# Stop dev server
docker-compose down

# View logs
docker logs nice-avatar-dev

# Full rebuild (clears cache)
docker-compose down && docker-compose up --build --no-cache
```

## SDK Versions

Current stack:
- **Expo**: 54.0.0
- **React Native**: 0.72.0
- **React**: 18.2.0
- **Node**: 18 (LTS)

These versions work together to avoid LogBox asset bundling issues and Flow type syntax errors.
