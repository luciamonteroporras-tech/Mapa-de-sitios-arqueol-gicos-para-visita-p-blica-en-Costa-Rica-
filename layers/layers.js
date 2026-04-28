var wms_layers = [];


        var lyr_GoogleTerrainHybrid_0 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_Sitiosalpblico_1 = new ol.format.GeoJSON();
var features_Sitiosalpblico_1 = format_Sitiosalpblico_1.readFeatures(json_Sitiosalpblico_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sitiosalpblico_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sitiosalpblico_1.addFeatures(features_Sitiosalpblico_1);
var lyr_Sitiosalpblico_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sitiosalpblico_1, 
                style: style_Sitiosalpblico_1,
                popuplayertitle: 'Sitios al público',
                interactive: true,
    title: 'Sitios al público<br />\
    <img src="styles/legend/Sitiosalpblico_1_0.png" /> El Farallón, Guanacaste<br />\
    <img src="styles/legend/Sitiosalpblico_1_1.png" /> Monumento Nacional Guayabo (Turrialba)<br />\
    <img src="styles/legend/Sitiosalpblico_1_2.png" /> Sitio Museo Finca 6 (Palmar Sur, Osa)<br />' });
var format_Cantones_de_Costa_Rica1_2 = new ol.format.GeoJSON();
var features_Cantones_de_Costa_Rica1_2 = format_Cantones_de_Costa_Rica1_2.readFeatures(json_Cantones_de_Costa_Rica1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cantones_de_Costa_Rica1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cantones_de_Costa_Rica1_2.addFeatures(features_Cantones_de_Costa_Rica1_2);
var lyr_Cantones_de_Costa_Rica1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cantones_de_Costa_Rica1_2, 
                style: style_Cantones_de_Costa_Rica1_2,
                popuplayertitle: 'Cantones_de_Costa_Rica (1)',
                interactive: true,
                title: '<img src="styles/legend/Cantones_de_Costa_Rica1_2.png" /> Cantones_de_Costa_Rica (1)'
            });

lyr_GoogleTerrainHybrid_0.setVisible(true);lyr_Sitiosalpblico_1.setVisible(true);lyr_Cantones_de_Costa_Rica1_2.setVisible(true);
var layersList = [lyr_GoogleTerrainHybrid_0,lyr_Sitiosalpblico_1,lyr_Cantones_de_Costa_Rica1_2];
lyr_Sitiosalpblico_1.set('fieldAliases', {'Nombre': 'Nombre', 'Latitud Y': 'Latitud Y', 'Longitud X': 'Longitud X', 'Descripci�': 'Descripci�', 'Tipo': 'Tipo', 'Imagen': 'Imagen', });
lyr_Cantones_de_Costa_Rica1_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOM_PROV': 'NOM_PROV', 'NOM_CANT_1': 'NOM_CANT_1', });
lyr_Sitiosalpblico_1.set('fieldImages', {'Nombre': 'TextEdit', 'Latitud Y': 'TextEdit', 'Longitud X': 'TextEdit', 'Descripci�': 'TextEdit', 'Tipo': 'TextEdit', 'Imagen': 'TextEdit', });
lyr_Cantones_de_Costa_Rica1_2.set('fieldImages', {'OBJECTID': 'Range', 'NOM_PROV': 'TextEdit', 'NOM_CANT_1': 'TextEdit', });
lyr_Sitiosalpblico_1.set('fieldLabels', {'Nombre': 'header label - visible with data', 'Latitud Y': 'no label', 'Longitud X': 'no label', 'Descripci�': 'no label', 'Tipo': 'no label', 'Imagen': 'no label', });
lyr_Cantones_de_Costa_Rica1_2.set('fieldLabels', {'OBJECTID': 'no label', 'NOM_PROV': 'no label', 'NOM_CANT_1': 'no label', });
lyr_Cantones_de_Costa_Rica1_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});