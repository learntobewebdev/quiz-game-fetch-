async function fetchGame(searchTerm) {
  const apiKey = "b1f5628d1d9942619ca19e120f648272";
  const url = `https://api.rawg.io/api/games?key=${apiKey}&search=${searchTerm}&page_size=30`;

  console.log("Going to take the data");
 

  try {
    const container = document.getElementById('game-list');

    container.innerHTML = "Loading... ";

    let response = await fetch(url);
    let data = await response.json();
    let games = data.results;
    
    
    container.innerHTML = "";

    if (games.length === 0) {
      container.innerHTML = "<h3>Oops! nothing inside</h3>";
      return;
    }

    games.forEach(game => {
      const image = game.background_image || "https://via.placeholder.com/200";

      const gameCard = `
      <div style = "
        border: 1px solid #ccc;
        margin: 10px;
        padding: 10px;"
      >
          <h3>${game.name}</h3>
          <img src="${game.background_image}" style= "
            width: 200px;" 
            alt="${game.name}"
          >
      <div>
      `;

      container.innerHTML += gameCard;

    });

    console.log("Data: ", data.results);
  } catch (error) {
    document.getElementById('game-list').innerHTML = "<h3>網絡連線有問題，請檢查吓！</h3>";
    console.log("Something wrong there... ", error);
  }
}

document.getElementById("search-btn").addEventListener("click", () => {
  const userInput = document.getElementById("search-input").value;
  if (userInput) {
    fetchGame(userInput);
  }
})


fetchGame("action");