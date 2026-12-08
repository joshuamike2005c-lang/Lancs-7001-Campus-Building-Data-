
import {LeafletMap, TileLayer,GeoJSON, Control, DomUtil} from 'leaflet';
import {geojsonFeature} from './Location.js';
import {updateYear} from './Info Display.js';
import {updateDay} from './Info Display.js';

		// Map
// the map code goes here including map view and features like the maximum bounds and zoom of the map
const map = new LeafletMap('map').setView([54.010311, -2.785525],19 ).setMaxBounds([[54.01894, -2.80349],[54.01894, -2.75817],[53.99377, -2.80349], [53.99450, -2.75817]]);
new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
// Adds a map layer to the base map, check if the features have info about them and display that information 
//Adds a map layer containing the building features of electricity to the base map
const geojsonLayer = new GeoJSON(geojsonFeature, {
	filter(feature) {
		return feature.properties.show_on_map;
	},
	style: Display,
	onEachFeature
}).addTo(map);

// Returns a colour based on the electricity usage data of the feature
function ElectricityColour(e){
	return e >= 500 ? '#a50f15' :
		e >= 400 ? '#de2d26' : 
		e >= 300 ? '#fb6a4a' :
		e >= 200 ? '#fc9272' :
		e >= 100 ? '#fcae91' :
	'#fee5d9';
}
// Displays the features with a black border and the fill colour based on information about the feature provided
function Display(feature){
	return {
		fillColor: ElectricityColour(Number(feature.properties["Power Usage"])),
		weight: 2,
		opacity: 1,
		color: '#000000',
		fillOpacity: 0.7
	};
}
// Highlights the bounds of the feature's (buildings's) geometry when the mouse hovers over it 
function highlightFeature(h) {
	const layer = h.target;
		layer.setStyle({
			weight: 5,
			color: '#42A4FF',
			
		});
		Power.update(layer.feature.properties);
	layer.bringToFront();
}
// Zooms to the feature when it is clicked on 
function onEachFeature(feature, layer) {
    if (feature.properties && feature.properties.Info) {
        layer.bindPopup(feature.properties.Info);
    }

    layer.on({
        pointerover: highlightFeature,
        pointerout: resetHighlight,
        click: handleFeatureClick
    });
}
// Resets the highlight of features when the mouse isnt hovering over them anymore and resets the power information 
function resetHighlight(h) {
	geojsonLayer.resetStyle(h.target);
	Power.update();
}
//Zooms in so the bounds of the map are around the building that has been selected
function handleFeatureClick(e) {
    map.fitBounds(e.target.getBounds());
    updateYear(e.target.feature.properties);
	updateDay(e.target.feature.properties);
}
const Power = new Control();
Power.onAdd = function (map) {
	// create a div with a class "info"
	Power._div = DomUtil.create('div', 'info'); 
	Power.update();
	Power._div.style.cssText = 'padding: 4px 4px; font: 14px/16px Arial, Helvetica, sans-serif; background: rgba(255,255,255,0.8); box-shadow: 0 0 15px rgba(0,0,0,0.2); border-radius: 5px;';
	return Power._div;
}
const legend = new Control({position: 'bottomright'});
legend.onAdd = function (map) {
	const div = DomUtil.create('div', 'info legend'),
		grades = [0, 100, 200, 300, 400, 500];
		div.style.cssText = 'padding: 6px 8px; background: rgba(255,255,255,0.8); line-height: 18px;';
	// loop through the power usage intervals and generate a label with a colored square for each interval
	for (let i = 0; i < grades.length; i++) {
		div.innerHTML +=
			'<i style="background:' + ElectricityColour(grades[i] + 1) + '"></i> ' +
			'<i style="display:inline-block; width:12px; height:12px; margin-right:5px; background:' + ElectricityColour(grades[i] + 1) 
			+ '"></i> ' + grades[i] + (grades[i + 1] ? '&ndash;' + grades[i + 1] + '<br>' : '+');
		}
	return div;
};
legend.addTo(map);
// method that we will use to update the control based on feature properties passed
Power.update = function (props) {
	Power._div.innerHTML = '<h4>Building Power Data</h4>' +  (props ?
		'<b>' + props.Info + '</b><br />' + props["Power Usage"] + ' KWH'
		: 'Select a building');
};
Power.addTo(map);







