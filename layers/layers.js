var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_dataset_11_24__1 = new ol.format.GeoJSON();
var features_dataset_11_24__1 = format_dataset_11_24__1.readFeatures(json_dataset_11_24__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dataset_11_24__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dataset_11_24__1.addFeatures(features_dataset_11_24__1);
var lyr_dataset_11_24__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dataset_11_24__1, 
                style: style_dataset_11_24__1,
                popuplayertitle: 'dataset_11_24_',
                interactive: true,
                title: '<img src="styles/legend/dataset_11_24__1.png" /> dataset_11_24_'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_dataset_11_24__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_dataset_11_24__1];
lyr_dataset_11_24__1.set('fieldAliases', {'fid': 'fid', 'ชื่อชุดข้อมูล': 'ชื่อชุดข้อมูล', 'อำเภอ': 'อำเภอ', 'ที่อยู่': 'ที่อยู่', 'ชื่อแหล่งท่องเที่ยว': 'ชื่อแหล่งท่องเที่ยว', 'ปี': 'ปี', 'Long': 'Long', 'lat': 'lat', 'หน่วยงวัด': 'หน่วยงวัด', 'หน่วยงานเจ้าของ': 'หน่วยงานเจ้าของ', });
lyr_dataset_11_24__1.set('fieldImages', {'fid': '', 'ชื่อชุดข้อมูล': 'TextEdit', 'อำเภอ': 'TextEdit', 'ที่อยู่': 'TextEdit', 'ชื่อแหล่งท่องเที่ยว': 'TextEdit', 'ปี': 'Range', 'Long': 'TextEdit', 'lat': 'TextEdit', 'หน่วยงวัด': 'TextEdit', 'หน่วยงานเจ้าของ': 'TextEdit', });
lyr_dataset_11_24__1.set('fieldLabels', {'fid': 'no label', 'ชื่อชุดข้อมูล': 'no label', 'อำเภอ': 'no label', 'ที่อยู่': 'no label', 'ชื่อแหล่งท่องเที่ยว': 'no label', 'ปี': 'no label', 'Long': 'no label', 'lat': 'no label', 'หน่วยงวัด': 'no label', 'หน่วยงานเจ้าของ': 'no label', });
lyr_dataset_11_24__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});