const searchInput = document.querySelector("#search");
const results = document.querySelector("#results");
const button = document.querySelector("#btnSearch");
const btnClear = document.getElementById("btnClear");

let menuVisible = false;

//Función que oculta o muestra el Menu

function mostrarOcultarMenu(){
    if(menuVisible){
        document.getElementById("nav").classList ="";
        menuVisible = false;
    }else{
        document.getElementById("nav").classList ="responsive";
        menuVisible = true;
    }
}
function seleccionar(){
    //Oculta el menu una vez que selecciona una opcion
    document.getElementById("nav").classList = "";
    menuVisible = false;
}

//detecto el scrolling para aplicar la animacion de la barra de habilidades
window.onscroll = function(){
    efectoHabilidades();
} 

btnClear.addEventListener("click", () => {
    searchInput.value = "";
});

async function getData() {

    const response = await fetch("travel_recommendation_api.json");
    const data = await response.json();

    return data;
}

async function searchData() {

    const query = searchInput.value.toLowerCase();

    if(query === ""){
        results.innerHTML = "";
        return;
    }

    const data = await getData();

    let html = "";

    // cities
    data.countries.forEach(country => {

        country.cities.forEach(city => {

            if(
                city.name.toLowerCase().includes(query) ||
                city.description.toLowerCase().includes(query)
            ){

                html += `
                <div>
                    <img src="${city.imageUrl}" alt="${city.name}" width="300">
                    <h3>${city.name}</h3>
                    <p>${city.description}</p>
                </div>
                `;
            }

        });

    });

    // temples
    data.temples.forEach(temple => {

        if(
            temple.name.toLowerCase().includes(query) ||
            temple.description.toLowerCase().includes(query)
        ){

            html += `
            <div>
                <img src="${city.imageUrl}" alt="${city.name}" width="300">
                <h3>${temple.name}</h3>
                <p>${temple.description}</p>
            </div>
            `;
        }

    });

    // beaches
    data.beaches.forEach(beach => {

        if(
            beach.name.toLowerCase().includes(query) ||
            beach.description.toLowerCase().includes(query)
        ){

            html += `
            <div>
                <img src="${city.imageUrl}" alt="${city.name}" width="300">
                <h3>${beach.name}</h3>
                <p>${beach.description}</p>
            </div>
            `;
        }

    });

    results.innerHTML = html;

}

button.addEventListener("click", searchData);
