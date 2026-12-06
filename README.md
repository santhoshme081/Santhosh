# Daylight

A small, responsive daily-habits page built with HTML, CSS, and vanilla JavaScript.
Habits and completion state are saved in your browser and reset each day.

## Run with Docker

1. Start Docker Desktop.
2. From this folder, build and start the app:

   ```sh
   docker compose up --build -d
   ```

3. Open [http://localhost:6969](http://localhost:6969).

Stop the app with:

```sh
docker compose down
```

## CI/CD deployment to Docker Desktop

The workflow in `.github/workflows/docker.yml` builds the image when a pull
request targets `main`. After a change is merged to `main`, it publishes the
image to GitHub Container Registry and deploys that exact commit to Docker
Desktop on this PC. The deployed site is available at
[http://localhost:6969](http://localhost:6969).

```text
ghcr.io/santhoshme081/santhosh:latest
```

### One-time runner setup

GitHub-hosted runners cannot access your local Docker Desktop, so deployment
uses a self-hosted runner on this PC:

1. In the GitHub repository, open **Settings → Actions → Runners → New
   self-hosted runner**, choose **Windows x64**, and follow GitHub's setup
   instructions.
2. Keep the runner online and make sure Docker Desktop is running for the same
   Windows account as the runner. The workflow locates Docker Desktop's CLI in
   its standard installation directory if it is not already on the runner's
   `PATH`.
3. Open or update a PR targeting `main` to run the build check. Merging it
   publishes the image and updates the Docker container automatically.

The workflow uses the repository-provided `GITHUB_TOKEN` for GHCR; no registry
password needs to be added as a secret.

## Run without Docker

Open `index.html` in a browser.
