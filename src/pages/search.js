import axios from 'axios';

export function SearchUi() {
  return `
    <div class='d-flex mt-5 text-center justify-content-center align-items-center flex-column'>
      <h1 class='text-center text-light'>Search</h1>
      <div class="input-group mt-3" style="width: 300px;">
        <input type="text" class="form-control" id="searchInp" placeholder="gasserdev">
        <button class="btn btn-primary" type="button" id="searchBtn">Search</button>
      </div>
      <div id="result" class="text-light d-flex flex-column justify-content-center align-items-center  mt-3"></div>
    </div>
  `;
}

export function SearchLogic() {
  const token = import.meta.env.VITE_GITHUB_TOKEN;
  const searchBtn = document.getElementById('searchBtn');
  const result = document.getElementById('result');

  searchBtn.addEventListener('click', async () => {
    const searchInp = document.getElementById('searchInp').value.trim();
    if (!searchInp) return alert('Enter User Name');

    try {
      const res = await axios.get(`https://api.github.com/users/${searchInp}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const user = res.data;
      result.innerHTML = `
        <div class='text-light d-flex flex-column justify-content-center align-items-center  mt-3 '>
          <img src="${user.avatar_url}" width="100" class="rounded-circle mb-2" />
          <h2>${user.name}  ${user.login === 'gasserdev' ? '<hr>  <span class="badge text-bg-warning text-dark">Admin</span><br>':""}</h2>
          <a  href='${user.html_url}'>@${user.login}</a>
          <p class='mb-2'>${user.bio || 'No bio available'}</p>
          <div class='d-flex gap-3  justify-content-evenly'>
            <p class='btn btn-primary' > followers : ${user.followers || 'Not available'}</p>
            <p class='btn btn-primary'> following : ${user.following || 'Not available'}</p>
          </div>
          <p class='btn btn-primary mt-3' > Repos : ${user.public_repos}</p>
        </div>
        <hr>
        <br>
        <img class=' mb-5  w-100' src="https://github-readme-activity-graph.vercel.app/graph?username=${user.login}&theme=github-dark-dimmed" />
        <div class="d-flex justify-content-center align-items-start flex-wrap gap-3">
          <img class=" rounded-3 " style="width: 400px; height: 200px;" src="https://github-readme-stats.vercel.app/api?username=${user.login}&show_icons=true&theme=tokyonight" alt="GitHub Stats"/>
          <img class=" rounded-3" style="width: 400px; height: 200px;" src="https://github-readme-stats.vercel.app/api/top-langs/?username=${user.login}&layout=compact&theme=tokyonight" alt="Top Languages"/>
        </div>



      `;
    } catch (err) {
      result.innerHTML = `<p class="text-danger">User Not Found</p>`;
      console.error(err);
    }
  });
}
