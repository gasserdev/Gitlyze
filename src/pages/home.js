export function Home() {
  return `
    <div class="container text-center mt-5 text-light">
      <div class="mb-5">
        <h1 class="fw-bold">
          <i class="fa-solid fa-code text-primary"></i> Welcome to <span class="text-primary">Gitlyze</span>
        </h1>
        <p class="lead mt-3">Find any GitHub user and explore their profile, followers, and repositories easily </p>
      </div>

      <div class="d-flex justify-content-center mt-4">
        <a href="/search" class="btn btn-primary btn-lg">
          <i class="fa-solid fa-magnifying-glass"></i> Start Searching
        </a>
      </div>

      <section class="mt-5 py-5 border-top">
        <h2 class="text-primary mb-4"><i class="fa-solid fa-handshake"></i> Special Thanks</h2>
        <p class="mb-4 text-secondary">This project wouldn't be possible without these amazing platforms </p>

        <div class="row justify-content-center align-items-center g-4">
          <div class="col-md-4">
            <div class="card bg-dark border-0 shadow-sm p-4">
              <div class="mb-3">
                <i class="fa-brands fa-github fa-5x text-light"></i>
              </div>
              <h4 class="text-light mt-3">GitHub</h4>
              <p class="text-secondary mt-2">Providing the powerful API that makes all this data possible.</p>
              <a href="https://github.com" target="_blank" class="btn btn-outline-light btn-sm mt-2">
                <i class="fa-brands fa-github"></i> Visit GitHub
              </a>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card bg-dark border-0 shadow-sm p-4">
              <div class="mb-3">
                <i class="fa-brands fa-v fa-5x text-light"></i>
              </div>
              <h4 class="text-light mt-3">Vercel</h4>
              <p class="text-secondary mt-2">Hosting the app with speed, security, and zero configuration.</p>
              <a href="https://vercel.com" target="_blank" class="btn btn-outline-light btn-sm mt-2">
                <i class="fa-brands fa-v"></i> Visit Vercel
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer class="mt-5 text-secondary small">
        <p>Made with love by <strong>Gasser Zayed</strong></p>
      </footer>
    </div>
  `;
}
