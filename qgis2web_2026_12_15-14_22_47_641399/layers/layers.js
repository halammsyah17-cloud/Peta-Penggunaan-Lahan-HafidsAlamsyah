var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Tutupan_Lahan_1 = new ol.format.GeoJSON();
var features_Tutupan_Lahan_1 = format_Tutupan_Lahan_1.readFeatures(json_Tutupan_Lahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tutupan_Lahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tutupan_Lahan_1.addFeatures(features_Tutupan_Lahan_1);
var lyr_Tutupan_Lahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tutupan_Lahan_1, 
                style: style_Tutupan_Lahan_1,
                popuplayertitle: 'Tutupan_Lahan',
                interactive: true,
    title: 'Tutupan_Lahan<br />\
    <img src="styles/legend/Tutupan_Lahan_1_0.png" /> Hutan<br />\
    <img src="styles/legend/Tutupan_Lahan_1_1.png" /> Kebun<br />\
    <img src="styles/legend/Tutupan_Lahan_1_2.png" /> Ladang<br />\
    <img src="styles/legend/Tutupan_Lahan_1_3.png" /> Lahan Kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_1_4.png" /> Pasir<br />\
    <img src="styles/legend/Tutupan_Lahan_1_5.png" /> Permukiman<br />\
    <img src="styles/legend/Tutupan_Lahan_1_6.png" /> Sawah<br />\
    <img src="styles/legend/Tutupan_Lahan_1_7.png" /> tanah kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_1_8.png" /> Tanah kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_1_9.png" /> Tanah Kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_1_10.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Tutupan_Lahan_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Tutupan_Lahan_1];
lyr_Tutupan_Lahan_1.set('fieldAliases', {'id': 'id', 'ttpan lahn': 'ttpan lahn', 'Nilai CP': 'Nilai CP', });
lyr_Tutupan_Lahan_1.set('fieldImages', {'id': 'TextEdit', 'ttpan lahn': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_Tutupan_Lahan_1.set('fieldLabels', {'id': 'no label', 'ttpan lahn': 'inline label - always visible', 'Nilai CP': 'no label', });
lyr_Tutupan_Lahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});