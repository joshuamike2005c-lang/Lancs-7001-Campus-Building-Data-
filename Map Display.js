
		import {LeafletMap, TileLayer,GeoJSON, DomUtil} from 'leaflet';
		import {geojsonFeature} from './Location.js';
		// the map code goes here including map view and features like the maximum bounds and zoom of the map
        const map = new LeafletMap('map').setView([54.010311, -2.785525],19 ).setMaxBounds([[54.01894, -2.80349],[54.01894, -2.75817],[53.99377, -2.80349], [53.99450, -2.75817]]);
		new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
			maxZoom: 19,
			attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
		}).addTo(map);
		// Adds a map layer to the base map, check if the features have info about them and display that information 
		
		function onEachFeature(feature,layer){
			if (feature.properties && feature.properties.Info) {
				layer.bindPopup(feature.properties.Info);
			}
			layer.on({
				pointerover: highlightFeature,
				pointerout: resetHighlight,
			});
		}
		function ElectricityColour(e){
			return e >= 500 ? '#a50f15' :
				e >= 400 ? '#de2d26' : 
				e >= 300 ? '#fb6a4a' :
				e >= 200 ? '#fc9272' :
				e >= 100 ? '#fcae91' :
			'#fee5d9';
		}

		function Display(feature){
			return {
				fillColor: ElectricityColour(Number(feature.properties["Power Usage"])),
				weight: 2,
				opacity: 1,
				color: '#000000',
				fillOpacity: 0.7
			};
		}

		function highlightFeature(h) {
			const layer = h.target;
				layer.setStyle({
					weight: 5,
					color: '#42A4FF',
				});
			layer.bringToFront();
		}

		const geojsonLayer = new GeoJSON(geojsonFeature, {
			filter(feature) {
				return feature.properties.show_on_map;
			},
			style: Display,
			onEachFeature
		}).addTo(map);

		function resetHighlight(h) {
			geojsonLayer.resetStyle(h.target);
		}
		function zoomToFeature(e) {
				map.fitBounds(e.target.getBounds());
		}



