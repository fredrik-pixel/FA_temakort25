ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([1379166.409921, 7480639.460462, 1402736.783617, 7493306.256300]);
var wms_layers = [];


        var lyr_Positronnolabelsretina_0 = new ol.layer.Tile({
            'title': 'Positron [no labels] (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}@2x.png'
            })
        });
var format_lokaplan_vedtaget_v_30_1 = new ol.format.GeoJSON();
var features_lokaplan_vedtaget_v_30_1 = format_lokaplan_vedtaget_v_30_1.readFeatures(json_lokaplan_vedtaget_v_30_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lokaplan_vedtaget_v_30_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lokaplan_vedtaget_v_30_1.addFeatures(features_lokaplan_vedtaget_v_30_1);
var lyr_lokaplan_vedtaget_v_30_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lokaplan_vedtaget_v_30_1, 
                style: style_lokaplan_vedtaget_v_30_1,
                popuplayertitle: 'lokaplan_vedtaget_v_3.0',
                interactive: true,
                title: '<img src="styles/legend/lokaplan_vedtaget_v_30_1.png" /> lokaplan_vedtaget_v_3.0'
            });
var format_lokalplan_foreslaaet_2 = new ol.format.GeoJSON();
var features_lokalplan_foreslaaet_2 = format_lokalplan_foreslaaet_2.readFeatures(json_lokalplan_foreslaaet_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lokalplan_foreslaaet_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lokalplan_foreslaaet_2.addFeatures(features_lokalplan_foreslaaet_2);
var lyr_lokalplan_foreslaaet_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lokalplan_foreslaaet_2, 
                style: style_lokalplan_foreslaaet_2,
                popuplayertitle: 'lokalplan_foreslaaet',
                interactive: true,
                title: '<img src="styles/legend/lokalplan_foreslaaet_2.png" /> lokalplan_foreslaaet'
            });
var format_frededeomrder_3 = new ol.format.GeoJSON();
var features_frededeomrder_3 = format_frededeomrder_3.readFeatures(json_frededeomrder_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_frededeomrder_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_frededeomrder_3.addFeatures(features_frededeomrder_3);
var lyr_frededeomrder_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_frededeomrder_3, 
                style: style_frededeomrder_3,
                popuplayertitle: 'frededeområder',
                interactive: true,
                title: '<img src="styles/legend/frededeomrder_3.png" /> frededeområder'
            });
var format_Temakortkasperstrandbeskhvidovre_4 = new ol.format.GeoJSON();
var features_Temakortkasperstrandbeskhvidovre_4 = format_Temakortkasperstrandbeskhvidovre_4.readFeatures(json_Temakortkasperstrandbeskhvidovre_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Temakortkasperstrandbeskhvidovre_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Temakortkasperstrandbeskhvidovre_4.addFeatures(features_Temakortkasperstrandbeskhvidovre_4);
var lyr_Temakortkasperstrandbeskhvidovre_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Temakortkasperstrandbeskhvidovre_4, 
                style: style_Temakortkasperstrandbeskhvidovre_4,
                popuplayertitle: 'Temakort kasper — strandbesk-hvidovre',
                interactive: false,
                title: '<img src="styles/legend/Temakortkasperstrandbeskhvidovre_4.png" /> Temakort kasper — strandbesk-hvidovre'
            });
var format_FritidogKultur_5 = new ol.format.GeoJSON();
var features_FritidogKultur_5 = format_FritidogKultur_5.readFeatures(json_FritidogKultur_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FritidogKultur_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FritidogKultur_5.addFeatures(features_FritidogKultur_5);
var lyr_FritidogKultur_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FritidogKultur_5, 
                style: style_FritidogKultur_5,
                popuplayertitle: 'Fritid og Kultur',
                interactive: true,
                title: '<img src="styles/legend/FritidogKultur_5.png" /> Fritid og Kultur'
            });
var format_bornehaver_6 = new ol.format.GeoJSON();
var features_bornehaver_6 = format_bornehaver_6.readFeatures(json_bornehaver_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bornehaver_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bornehaver_6.addFeatures(features_bornehaver_6);
var lyr_bornehaver_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bornehaver_6, 
                style: style_bornehaver_6,
                popuplayertitle: 'bornehaver',
                interactive: true,
                title: '<img src="styles/legend/bornehaver_6.png" /> bornehaver'
            });
var format_folkeskoler_7 = new ol.format.GeoJSON();
var features_folkeskoler_7 = format_folkeskoler_7.readFeatures(json_folkeskoler_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_folkeskoler_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_folkeskoler_7.addFeatures(features_folkeskoler_7);
var lyr_folkeskoler_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_folkeskoler_7, 
                style: style_folkeskoler_7,
                popuplayertitle: 'folkeskoler',
                interactive: true,
                title: '<img src="styles/legend/folkeskoler_7.png" /> folkeskoler'
            });
var format_TemakortkasperTrossamfund_8 = new ol.format.GeoJSON();
var features_TemakortkasperTrossamfund_8 = format_TemakortkasperTrossamfund_8.readFeatures(json_TemakortkasperTrossamfund_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TemakortkasperTrossamfund_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TemakortkasperTrossamfund_8.addFeatures(features_TemakortkasperTrossamfund_8);
var lyr_TemakortkasperTrossamfund_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TemakortkasperTrossamfund_8, 
                style: style_TemakortkasperTrossamfund_8,
                popuplayertitle: 'Temakort kasper — Trossamfund',
                interactive: true,
                title: '<img src="styles/legend/TemakortkasperTrossamfund_8.png" /> Temakort kasper — Trossamfund'
            });
var format_SamletAndreasToiletter_9 = new ol.format.GeoJSON();
var features_SamletAndreasToiletter_9 = format_SamletAndreasToiletter_9.readFeatures(json_SamletAndreasToiletter_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SamletAndreasToiletter_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SamletAndreasToiletter_9.addFeatures(features_SamletAndreasToiletter_9);
var lyr_SamletAndreasToiletter_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SamletAndreasToiletter_9, 
                style: style_SamletAndreasToiletter_9,
                popuplayertitle: 'Samlet Andreas — Toiletter',
                interactive: true,
                title: '<img src="styles/legend/SamletAndreasToiletter_9.png" /> Samlet Andreas — Toiletter'
            });

lyr_Positronnolabelsretina_0.setVisible(true);lyr_lokaplan_vedtaget_v_30_1.setVisible(true);lyr_lokalplan_foreslaaet_2.setVisible(true);lyr_frededeomrder_3.setVisible(true);lyr_Temakortkasperstrandbeskhvidovre_4.setVisible(true);lyr_FritidogKultur_5.setVisible(true);lyr_bornehaver_6.setVisible(true);lyr_folkeskoler_7.setVisible(true);lyr_TemakortkasperTrossamfund_8.setVisible(true);lyr_SamletAndreasToiletter_9.setVisible(true);
var layersList = [lyr_Positronnolabelsretina_0,lyr_lokaplan_vedtaget_v_30_1,lyr_lokalplan_foreslaaet_2,lyr_frededeomrder_3,lyr_Temakortkasperstrandbeskhvidovre_4,lyr_FritidogKultur_5,lyr_bornehaver_6,lyr_folkeskoler_7,lyr_TemakortkasperTrossamfund_8,lyr_SamletAndreasToiletter_9];
lyr_lokaplan_vedtaget_v_30_1.set('fieldAliases', {'plannr': 'plannr', 'plannavn': 'plannavn', 'datovedt': 'datovedt', 'doklink': 'doklink', 'anvendelse': 'anvendelse', });
lyr_lokalplan_foreslaaet_2.set('fieldAliases', {'fid': 'fid', 'plannr': 'plannr', 'plannavn': 'plannavn', 'datovedt': 'datovedt', 'doklink': 'doklink', 'anvendelse': 'anvendelse', });
lyr_frededeomrder_3.set('fieldAliases', {'fid': 'fid', 'Temakode': 'Temakode', 'Temanavn': 'Temanavn', 'Objekt_id': 'Objekt_id', 'Version_id': 'Version_id', 'Systid_fra': 'Systid_fra', 'Systid_til': 'Systid_til', 'Oprettet': 'Oprettet', 'Oprindkode': 'Oprindkode', 'Oprindelse': 'Oprindelse', 'Statuskode': 'Statuskode', 'Status': 'Status', 'Off_kode': 'Off_kode', 'Offentlig': 'Offentlig', 'CVR_kode': 'CVR_kode', 'CVR_navn': 'CVR_navn', 'Bruger_id': 'Bruger_id', 'Link': 'Link', 'Shape_area': 'Shape_area', 'Shape_leng': 'Shape_leng', 'Fred_tkode': 'Fred_tkode', 'Fred_tnavn': 'Fred_tnavn', 'Reg_nr': 'Reg_nr', 'Fred_navn': 'Fred_navn', 'Aendr_kode': 'Aendr_kode', 'Aendrbegr': 'Aendrbegr', 'Aar_fredn': 'Aar_fredn', 'Gyldig_fra': 'Gyldig_fra', 'Gyldig_til': 'Gyldig_til', });
lyr_Temakortkasperstrandbeskhvidovre_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'metadataproperty': 'metadataproperty', 'description_href': 'description_href', 'description_title': 'description_title', 'description_nilreason': 'description_nilreason', 'description': 'description', 'descriptionreference_href': 'descriptionreference_href', 'descriptionreference_title': 'descriptionreference_title', 'descriptionreference_nilreason': 'descriptionreference_nilreason', 'identifier_codespace': 'identifier_codespace', 'identifier': 'identifier', 'name': 'name', 'location_location': 'location_location', 'forretningshaendelse': 'forretningshaendelse', 'senestesaglokalid': 'senestesaglokalid', 'forretningsproces': 'forretningsproces', 'id.namespace': 'id.namespace', 'id.lokalid': 'id.lokalid', 'paataenkthandling': 'paataenkthandling', 'registreringfra': 'registreringfra', 'virkningfra': 'virkningfra', 'virkningsaktoer': 'virkningsaktoer', 'temafladeid': 'temafladeid', 'tematype': 'tematype', 'jordstykkelokalid': 'jordstykkelokalid', });
lyr_FritidogKultur_5.set('fieldAliases', {'Fritid nav': 'Fritid nav', 'Adresse': 'Adresse', 'By': 'By', 'Hjemmeside': 'Hjemmeside', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_bornehaver_6.set('fieldAliases', {'fid': 'fid', 'Institutio': 'Institutio', 'Type': 'Type', 'Adresse': 'Adresse', 'By': 'By', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type_1': 'type_1', 'latlong': 'latlong', });
lyr_folkeskoler_7.set('fieldAliases', {'fid': 'fid', 'Skolenavn': 'Skolenavn', 'Adresse': 'Adresse', 'By': 'By', 'Hjemmeside': 'Hjemmeside', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_TemakortkasperTrossamfund_8.set('fieldAliases', {'fid': 'fid', 'Trossamfun': 'Trossamfun', 'Adresse': 'Adresse', 'By': 'By', 'Hjemmeside': 'Hjemmeside', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_SamletAndreasToiletter_9.set('fieldAliases', {'fid': 'fid', 'Enhed': 'Enhed', 'Adresse': 'Adresse', 'by': 'by', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_lokaplan_vedtaget_v_30_1.set('fieldImages', {'plannr': 'TextEdit', 'plannavn': 'TextEdit', 'datovedt': 'TextEdit', 'doklink': 'TextEdit', 'anvendelse': 'TextEdit', });
lyr_lokalplan_foreslaaet_2.set('fieldImages', {'fid': 'TextEdit', 'plannr': 'TextEdit', 'plannavn': 'TextEdit', 'datovedt': 'TextEdit', 'doklink': 'TextEdit', 'anvendelse': 'TextEdit', });
lyr_frededeomrder_3.set('fieldImages', {'fid': 'TextEdit', 'Temakode': 'TextEdit', 'Temanavn': 'TextEdit', 'Objekt_id': 'TextEdit', 'Version_id': 'TextEdit', 'Systid_fra': 'TextEdit', 'Systid_til': 'TextEdit', 'Oprettet': 'TextEdit', 'Oprindkode': 'TextEdit', 'Oprindelse': 'TextEdit', 'Statuskode': 'TextEdit', 'Status': 'TextEdit', 'Off_kode': 'TextEdit', 'Offentlig': 'TextEdit', 'CVR_kode': 'TextEdit', 'CVR_navn': 'TextEdit', 'Bruger_id': 'TextEdit', 'Link': 'TextEdit', 'Shape_area': 'TextEdit', 'Shape_leng': 'TextEdit', 'Fred_tkode': 'TextEdit', 'Fred_tnavn': 'TextEdit', 'Reg_nr': 'TextEdit', 'Fred_navn': 'TextEdit', 'Aendr_kode': 'TextEdit', 'Aendrbegr': 'TextEdit', 'Aar_fredn': 'TextEdit', 'Gyldig_fra': 'TextEdit', 'Gyldig_til': 'TextEdit', });
lyr_Temakortkasperstrandbeskhvidovre_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'metadataproperty': 'TextEdit', 'description_href': 'TextEdit', 'description_title': 'TextEdit', 'description_nilreason': 'TextEdit', 'description': 'TextEdit', 'descriptionreference_href': 'TextEdit', 'descriptionreference_title': 'TextEdit', 'descriptionreference_nilreason': 'TextEdit', 'identifier_codespace': 'TextEdit', 'identifier': 'TextEdit', 'name': 'TextEdit', 'location_location': 'TextEdit', 'forretningshaendelse': 'TextEdit', 'senestesaglokalid': 'TextEdit', 'forretningsproces': 'TextEdit', 'id.namespace': 'TextEdit', 'id.lokalid': 'TextEdit', 'paataenkthandling': 'TextEdit', 'registreringfra': 'DateTime', 'virkningfra': 'DateTime', 'virkningsaktoer': 'TextEdit', 'temafladeid': 'TextEdit', 'tematype': 'TextEdit', 'jordstykkelokalid': 'TextEdit', });
lyr_FritidogKultur_5.set('fieldImages', {'Fritid nav': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'Hjemmeside': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_na': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_bornehaver_6.set('fieldImages', {'fid': 'TextEdit', 'Institutio': 'TextEdit', 'Type': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_na': 'TextEdit', 'category': 'TextEdit', 'type_1': 'TextEdit', 'latlong': 'TextEdit', });
lyr_folkeskoler_7.set('fieldImages', {'fid': 'TextEdit', 'Skolenavn': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'Hjemmeside': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_na': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_TemakortkasperTrossamfund_8.set('fieldImages', {'fid': 'TextEdit', 'Trossamfun': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'Hjemmeside': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_na': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_SamletAndreasToiletter_9.set('fieldImages', {'fid': 'TextEdit', 'Enhed': 'TextEdit', 'Adresse': 'TextEdit', 'by': 'TextEdit', 'result_num': 'Hidden', 'osm_id': 'Hidden', 'display_na': 'Hidden', 'category': 'Hidden', 'type': 'Hidden', 'latlong': 'Hidden', });
lyr_lokaplan_vedtaget_v_30_1.set('fieldLabels', {'plannr': 'inline label - always visible', 'plannavn': 'inline label - always visible', 'datovedt': 'inline label - always visible', 'doklink': 'inline label - always visible', 'anvendelse': 'inline label - always visible', });
lyr_lokalplan_foreslaaet_2.set('fieldLabels', {'fid': 'no label', 'plannr': 'no label', 'plannavn': 'no label', 'datovedt': 'no label', 'doklink': 'no label', 'anvendelse': 'no label', });
lyr_frededeomrder_3.set('fieldLabels', {'fid': 'no label', 'Temakode': 'no label', 'Temanavn': 'no label', 'Objekt_id': 'no label', 'Version_id': 'no label', 'Systid_fra': 'no label', 'Systid_til': 'no label', 'Oprettet': 'no label', 'Oprindkode': 'no label', 'Oprindelse': 'no label', 'Statuskode': 'no label', 'Status': 'no label', 'Off_kode': 'no label', 'Offentlig': 'no label', 'CVR_kode': 'no label', 'CVR_navn': 'no label', 'Bruger_id': 'no label', 'Link': 'no label', 'Shape_area': 'no label', 'Shape_leng': 'no label', 'Fred_tkode': 'no label', 'Fred_tnavn': 'no label', 'Reg_nr': 'no label', 'Fred_navn': 'no label', 'Aendr_kode': 'no label', 'Aendrbegr': 'no label', 'Aar_fredn': 'no label', 'Gyldig_fra': 'no label', 'Gyldig_til': 'no label', });
lyr_Temakortkasperstrandbeskhvidovre_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'metadataproperty': 'no label', 'description_href': 'no label', 'description_title': 'no label', 'description_nilreason': 'no label', 'description': 'no label', 'descriptionreference_href': 'no label', 'descriptionreference_title': 'no label', 'descriptionreference_nilreason': 'no label', 'identifier_codespace': 'no label', 'identifier': 'no label', 'name': 'no label', 'location_location': 'no label', 'forretningshaendelse': 'no label', 'senestesaglokalid': 'no label', 'forretningsproces': 'no label', 'id.namespace': 'no label', 'id.lokalid': 'no label', 'paataenkthandling': 'no label', 'registreringfra': 'no label', 'virkningfra': 'no label', 'virkningsaktoer': 'no label', 'temafladeid': 'no label', 'tematype': 'no label', 'jordstykkelokalid': 'no label', });
lyr_FritidogKultur_5.set('fieldLabels', {'Fritid nav': 'no label', 'Adresse': 'no label', 'By': 'no label', 'Hjemmeside': 'no label', 'result_num': 'no label', 'osm_id': 'no label', 'display_na': 'no label', 'category': 'no label', 'type': 'no label', 'latlong': 'no label', });
lyr_bornehaver_6.set('fieldLabels', {'fid': 'no label', 'Institutio': 'no label', 'Type': 'no label', 'Adresse': 'no label', 'By': 'no label', 'result_num': 'no label', 'osm_id': 'no label', 'display_na': 'no label', 'category': 'no label', 'type_1': 'no label', 'latlong': 'no label', });
lyr_folkeskoler_7.set('fieldLabels', {'fid': 'no label', 'Skolenavn': 'no label', 'Adresse': 'no label', 'By': 'no label', 'Hjemmeside': 'no label', 'result_num': 'no label', 'osm_id': 'no label', 'display_na': 'no label', 'category': 'no label', 'type': 'no label', 'latlong': 'no label', });
lyr_TemakortkasperTrossamfund_8.set('fieldLabels', {'fid': 'no label', 'Trossamfun': 'no label', 'Adresse': 'no label', 'By': 'no label', 'Hjemmeside': 'no label', 'result_num': 'no label', 'osm_id': 'no label', 'display_na': 'no label', 'category': 'no label', 'type': 'no label', 'latlong': 'no label', });
lyr_SamletAndreasToiletter_9.set('fieldLabels', {'fid': 'no label', 'Enhed': 'no label', 'Adresse': 'no label', 'by': 'no label', });
lyr_SamletAndreasToiletter_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});