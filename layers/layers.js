var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_MapadeDN_m_1 = new ol.format.GeoJSON();
var features_MapadeDN_m_1 = format_MapadeDN_m_1.readFeatures(json_MapadeDN_m_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MapadeDN_m_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MapadeDN_m_1.addFeatures(features_MapadeDN_m_1);
var lyr_MapadeDN_m_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MapadeDN_m_1, 
                style: style_MapadeDN_m_1,
                popuplayertitle: 'Mapa de DN_m',
                interactive: true,
    title: 'Mapa de DN_m<br />\
    <img src="styles/legend/MapadeDN_m_1_0.png" /> 0.04 - 0.15<br />\
    <img src="styles/legend/MapadeDN_m_1_1.png" /> 0.15 - 0.23<br />\
    <img src="styles/legend/MapadeDN_m_1_2.png" /> 0.23 - 0.34<br />\
    <img src="styles/legend/MapadeDN_m_1_3.png" /> 0.34 - 0.917<br />\
    <img src="styles/legend/MapadeDN_m_1_4.png" /> 0.917 - 3.739<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_MapadeDN_m_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_MapadeDN_m_1];
lyr_MapadeDN_m_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'ESPECIE ': 'ESPECIE ', 'layer': 'layer', 'path': 'path', });
lyr_MapadeDN_m_1.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'ESPECIE ': '', 'layer': '', 'path': '', });
lyr_MapadeDN_m_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'ESPECIE ': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_MapadeDN_m_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});