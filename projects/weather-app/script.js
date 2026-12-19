// تطبيق الطقس — يستخدم Open-Meteo API المجاني بدون مفتاح
const result = document.getElementById('result');

const WEATHER = {
  0: ['☀️', 'صافي'], 1: ['🌤️', 'صافي غالبًا'], 2: ['⛅', 'غائم جزئيًا'],
  3: ['☁️', 'غائم'], 45: ['🌫️', 'ضباب'], 48: ['🌫️', 'ضباب'],
  51: ['🌦️', 'رذاذ خفيف'], 53: ['🌦️', 'رذاذ'], 55: ['🌧️', 'رذاذ كثيف'],
  61: ['🌧️', 'مطر خفيف'], 63: ['🌧️', 'مطر'], 65: ['🌧️', 'مطر غزير'],
  71: ['🌨️', 'ثلج خفيف'], 73: ['🌨️', 'ثلج'], 75: ['❄️', 'ثلج كثيف'],
  80: ['🌦️', 'زخات مطر'], 81: ['🌧️', 'زخات مطر'], 82: ['⛈️', 'زخات غزيرة'],
  95: ['⛈️', 'عواصف رعدية'], 96: ['⛈️', 'عواصف مع بَرَد'], 99: ['⛈️', 'عواصف مع بَرَد']
};

async function search(city) {
  result.innerHTML = 'جاري البحث... ⏳';
  try {
    const geoRes = await fetch(
      'https://geocoding-api.open-meteo.com/v1/search?name=' +
      encodeURIComponent(city) + '&count=1&language=ar'
    );
    const geo = await geoRes.json();
    if (!geo.results || !geo.results.length) {
      result.innerHTML = '<span class="error">ما لقيت هاي المدينة، جرّب اسم ثاني.</span>';
      return;
    }
    const place = geo.results[0];
    const wxRes = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=' + place.latitude +
      '&longitude=' + place.longitude +
      '&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m'
    );
    const wx = await wxRes.json();
    const cur = wx.current;
    const [emoji, label] = WEATHER[cur.weather_code] || ['🌡️', 'غير معروف'];
    result.innerHTML =
      '<div class="emoji">' + emoji + '</div>' +
      '<div class="temp">' + Math.round(cur.temperature_2m) + '°</div>' +
      '<div class="city">' + place.name + (place.country ? '، ' + place.country : '') + '</div>' +
      '<div>' + label + '</div>' +
      '<div class="details">' +
        '<div>💧 الرطوبة<br><b>' + cur.relative_humidity_2m + '%</b></div>' +
        '<div>💨 الرياح<br><b>' + Math.round(cur.wind_speed_10m) + ' كم/س</b></div>' +
      '</div>';
  } catch (e) {
    result.innerHTML = '<span class="error">صار خطأ بالاتصال، جرّب مرة ثانية.</span>';
  }
}

document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  const city = document.getElementById('city').value.trim();
  if (city) search(city);
};
document.querySelectorAll('.quick button').forEach(b => {
  b.onclick = () => search(b.dataset.city);
});
