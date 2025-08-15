document.querySelector('#search').addEventListener('submit', async (event) => {
    event.preventDefault();

    const cityName = document.querySelector('#city_name').value.trim();

    if (!cityName) {
        return alert('Você precisa digitar uma cidade...');
    }

    const apikey = 'e7139e71e7a9082c3a285808454efca6';
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apikey}&units=metric&lang=pt_br`;

    const results = await fetch(apiurl);
    const json = await results.json();

    if (json.cod === 200) {
        showinfo({
            city: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempMax: json.main.temp_max,
            tempMin: json.main.temp_min,
            description: json.weather[0].description,
            tempicon: json.weather[0].icon,
            windSpeed: json.wind.speed,
            humidity: json.main.humidity
        });
    } else {
        showalert('Cidade não encontrada.');
    }
});

function showinfo(json) {
    showalert('');

    document.querySelector('#weather').classList.add('show');

    document.querySelector('#title').innerHTML = `${json.city}, ${json.country}`;
    document.querySelector('#temp_value').innerHTML = `${json.temp.toFixed(1).toString().replace('.', ',')}°C`;
    document.querySelector('#temp_description').innerHTML = `${json.description.charAt(0).toUpperCase() + json.description.slice(1)}`;
    document.querySelector('#temp_img').setAttribute('src', `https://openweathermap.org/img/wn/${json.tempicon}@2x.png`);
    document.querySelector('#temp_max').innerHTML = `↑ ${json.tempMax.toFixed(1).toString().replace('.', ',')}°C`;
    document.querySelector('#temp_min').innerHTML = `↓ ${json.tempMin.toFixed(1).toString().replace('.', ',')}°C`;
    document.querySelector('#humidity').innerHTML = `💧 ${json.humidity}%`;
    document.querySelector('#wind').innerHTML = `💨 ${json.windSpeed.toFixed(1)} km/h`;
}

function showalert(msg) {
    document.querySelector('#alert').innerHTML = msg;
}
document.addEventListener('DOMContentLoaded', () => {
  const interruptor = document.getElementById('interruptor');
  const temaSalvo = localStorage.getItem('tema');
  if (temaSalvo === 'escuro') {
    document.body.classList.add('dark-mode');
    interruptor.classList.add('dark');
  }

  interruptor.addEventListener('click', () => {
    const modoEscuroAtivo = document.body.classList.toggle('dark-mode');
    interruptor.classList.toggle('dark');
    localStorage.setItem('tema', modoEscuroAtivo ? 'escuro' : 'claro');
  });
});


 //     .-"````"-.
//  .-'  _   _   '-
//  /   _(o)_(o)_   \
// |  /     ^     \  |
// | | \_jujuba_/ |  |
//  \ \    ===    / /
 //-  '-._______,-'
 //  -  /_/   \_\
 //-  /___________\
 //- (_____________)