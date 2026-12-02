// Coverage map on the contact page: the rough area Ramon covers from Lychpit,
// with the main towns marked.
document.addEventListener('DOMContentLoaded', function () {
  var el = document.getElementById('coverage-map');
  if (!el || typeof L === 'undefined') return;
  var base = [51.2790, -1.0560];
  var map = L.map(el, { scrollWheelZoom: false, zoomControl: true, zoomSnap: 0.25 }).setView(base, 9);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 14,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  var area = L.polygon([
    [51.485, -0.990], [51.470, -0.880], [51.330, -0.780], [51.250, -0.770], [51.130, -0.900],
    [51.060, -1.120], [51.010, -1.340], [51.120, -1.560], [51.250, -1.560], [51.430, -1.400]
  ], { color: '#005484', weight: 2, fillColor: '#005484', fillOpacity: 0.12 }).addTo(map);
  map.fitBounds(area.getBounds(), { padding: [6, 6] });
  L.circleMarker(base, { radius: 8, color: '#ffffff', weight: 2, fillColor: '#005484', fillOpacity: 1 })
    .addTo(map)
    .bindTooltip('Basingstoke Oven Cleaning, Lychpit', { permanent: true, direction: 'top', offset: [0, -8], className: 'coverage-base' });
  var towns = [
    ['Reading', 51.4543, -0.9781, 'right'], ['Newbury', 51.4014, -1.3231, 'left'], ['Thatcham', 51.4040, -1.2610, 'right'],
    ['Tadley', 51.3500, -1.1280, 'right'], ['Hook', 51.2800, -0.9630, 'right'], ['Fleet', 51.2834, -0.8410, 'right'],
    ['Odiham', 51.2540, -0.9400, 'right'], ['Alton', 51.1490, -0.9740, 'right'], ['Winchester', 51.0632, -1.3080, 'right'],
    ['New Alresford', 51.0900, -1.1630, 'right'], ['Andover', 51.2110, -1.4920, 'right'], ['Oakley', 51.2520, -1.1810, 'bottom']
  ];
  var narrow = el.clientWidth < 520;
  towns.forEach(function (t) {
    var dir = narrow && t[2] > -0.95 ? 'left' : t[3];
    L.circleMarker([t[1], t[2]], { radius: 4, color: '#333333', weight: 1, fillColor: '#333333', fillOpacity: 0.8 })
      .addTo(map)
      .bindTooltip(t[0], { permanent: true, direction: dir, offset: [dir === 'left' ? -6 : 6, 0], className: 'coverage-town' });
  });
});
